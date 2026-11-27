interface R2ObjectBody {
  readonly body: ReadableStream;
  readonly size: number;
  readonly etag: string;
  readonly httpMetadata?: {
    contentType?: string;
    contentDisposition?: string;
    cacheControl?: string;
  };
}

interface R2BucketBinding {
  get(key: string): Promise<R2ObjectBody | null>;
  head(key: string): Promise<Omit<R2ObjectBody, 'body'> | null>;
}

interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsFetcher;
  MEDIA_BUCKET: R2BucketBinding;
  SESSION_SECRET: string;
}

interface SessionPayload {
  exp: number;
  nonce: string;
}

const SESSION_TTL_SECONDS = 15 * 60; // 15 minutos
const MEDIA_PREFIX = '/media/';
const SESSION_ENDPOINT = '/api/media-session';

const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
  pdf: 'application/pdf',
};

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCodePoint(byte);
  }
  let base64Url = btoa(binary).replaceAll('+', '-').replaceAll('/', '_');
  while (base64Url.endsWith('=')) {
    base64Url = base64Url.slice(0, -1);
  }
  return base64Url;
}

function fromBase64Url(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) return null;
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

async function createSessionToken(secret: string): Promise<{ token: string; expiresAt: number }> {
  const nowSeconds = Math.floor(Date.now() / 1000);
  const expiresAt = nowSeconds + SESSION_TTL_SECONDS;
  const nonceBytes = new Uint8Array(12);
  crypto.getRandomValues(nonceBytes);

  const payload: SessionPayload = {
    exp: expiresAt,
    nonce: toBase64Url(nonceBytes),
  };

  const payloadB64 = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const signature = await crypto.subtle.sign('HMAC', key, textEncoder.encode(payloadB64));
  const signatureB64 = toBase64Url(new Uint8Array(signature));

  return {
    token: `${payloadB64}.${signatureB64}`,
    expiresAt: expiresAt * 1000,
  };
}

async function verifySessionToken(token: string | null, secret: string): Promise<boolean> {
  if (!token || !secret) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadB64, signatureB64] = parts;
  const signatureBytes = fromBase64Url(signatureB64);
  if (!signatureBytes) return false;

  const key = await importHmacKey(secret);
  const isSignatureValid = await crypto.subtle.verify(
    'HMAC',
    key,
    signatureBytes,
    textEncoder.encode(payloadB64),
  );
  if (!isSignatureValid) return false;

  const payloadBytes = fromBase64Url(payloadB64);
  if (!payloadBytes) return false;

  try {
    const payload = JSON.parse(textDecoder.decode(payloadBytes)) as Partial<SessionPayload>;
    if (typeof payload.exp !== 'number') return false;
    const nowSeconds = Math.floor(Date.now() / 1000);
    return payload.exp > nowSeconds;
  } catch {
    return false;
  }
}

function sanitizeR2Key(pathname: string): string | null {
  const rawKey = pathname.slice(MEDIA_PREFIX.length);
  if (!rawKey) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawKey);
  } catch {
    return null;
  }

  const normalized = decoded.replace(/^\/+/, '');
  if (!normalized || normalized.includes('..') || normalized.includes('\\')) {
    return null;
  }
  return normalized;
}

function inferContentType(key: string, fallback?: string): string {
  if (fallback) return fallback;
  const ext = key.split('.').pop()?.toLowerCase() ?? '';
  return CONTENT_TYPE_BY_EXT[ext] ?? 'application/octet-stream';
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function handleMediaRequest(request: Request, url: URL, env: Env): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return jsonResponse({ error: 'Method Not Allowed' }, 405);
  }

  if (!env.SESSION_SECRET) {
    return jsonResponse({ error: 'SESSION_SECRET not configured' }, 500);
  }

  const token = url.searchParams.get('t');
  const isValid = await verifySessionToken(token, env.SESSION_SECRET);
  if (!isValid) {
    return jsonResponse({ error: 'Forbidden: valid media session token required' }, 403);
  }

  const key = sanitizeR2Key(url.pathname);
  if (!key) {
    return jsonResponse({ error: 'Bad Request' }, 400);
  }

  const object =
    request.method === 'HEAD' ? await env.MEDIA_BUCKET.head(key) : await env.MEDIA_BUCKET.get(key);

  if (!object) {
    return jsonResponse({ error: 'Not Found' }, 404);
  }

  const headers = new Headers();
  headers.set('Content-Type', inferContentType(key, object.httpMetadata?.contentType));
  headers.set('Cache-Control', 'private, no-store');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('ETag', object.etag);
  if (object.httpMetadata?.contentDisposition) {
    headers.set('Content-Disposition', object.httpMetadata.contentDisposition);
  }

  return new Response(request.method === 'HEAD' ? null : (object as R2ObjectBody).body, {
    status: 200,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === SESSION_ENDPOINT) {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405);
      }
      if (!env.SESSION_SECRET) {
        return jsonResponse({ error: 'SESSION_SECRET not configured' }, 500);
      }
      const session = await createSessionToken(env.SESSION_SECRET);
      return jsonResponse(session, 200);
    }

    if (url.pathname.startsWith(MEDIA_PREFIX)) {
      return handleMediaRequest(request, url, env);
    }

    return env.ASSETS.fetch(request);
  },
};
