import { DestroyRef, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';

interface MediaSessionResponse {
  token: string;
  expiresAt: number;
}

@Injectable({ providedIn: 'root' })
export class MediaSessionService {
  private readonly destroyRef = inject(DestroyRef);
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;

  readonly token = signal<string | null>(null);

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.refreshTimer) {
        clearTimeout(this.refreshTimer);
        this.refreshTimer = null;
      }
    });
  }

  async init(): Promise<void> {
    if (!environment.mediaBaseUrl || typeof fetch === 'undefined') {
      return;
    }
    await this.fetchSession();
  }

  resolve(url: string | null | undefined): string {
    if (!url) return '';
    const token = this.token();
    if (!token) return url;

    const base = environment.mediaBaseUrl.trim().replace(/\/+$/, '');
    if (!base || !url.startsWith(`${base}/`)) {
      return url;
    }

    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}t=${encodeURIComponent(token)}`;
  }

  private async fetchSession(): Promise<void> {
    try {
      const response = await fetch('/api/media-session', {
        method: 'POST',
        cache: 'no-store',
      });
      if (!response.ok) return;

      const data = (await response.json()) as Partial<MediaSessionResponse>;
      if (typeof data.token !== 'string' || !data.token) return;

      this.token.set(data.token);
      this.scheduleRefresh(data.expiresAt);
    } catch {
      // Sin backend Worker activo (por ej. en tests unitarios o ng serve), se mantiene sin token.
    }
  }

  private scheduleRefresh(expiresAt?: number): void {
    if (this.refreshTimer) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    if (typeof expiresAt !== 'number') return;

    const refreshInMs = Math.max(expiresAt - Date.now() - 60_000, 30_000);
    this.refreshTimer = setTimeout(() => {
      void this.fetchSession();
    }, refreshInMs);
  }
}
