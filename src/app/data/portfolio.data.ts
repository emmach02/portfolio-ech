import { environment } from '../../environments/environment';

export type DiagramType = 'edge' | 'telemetry' | 'cloud' | 'appsec' | 'almacenit';

/**
 * Resuelve la URL de una imagen usando `environment.mediaBaseUrl` (Cloudflare R2 en producción)
 * o ruta relativa local en `public/` cuando `mediaBaseUrl` está vacío.
 */
export function mediaUrl(path: string, baseUrl: string = environment.mediaBaseUrl): string {
  const cleanPath = path.trim().replace(/^\/+/, '');
  if (!cleanPath) return '';
  if (/^https?:\/\//i.test(cleanPath)) return cleanPath;

  const cleanBase = baseUrl.trim().replace(/\/+$/, '');
  return cleanBase ? `${cleanBase}/${cleanPath}` : cleanPath;
}

export interface ProfileConfig {
  promptUser: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  email: string;
  github: string;
  linkedin: string;
  /** Ruta relativa en `public/` (ej: "img/perfil.jpg"). Si está vacía se muestra el placeholder. */
  avatarUrl?: string;
  /** URL del CV en PDF (ej: `mediaUrl('CV_2026_Chaile_v1.pdf')`). */
  cvUrl?: string;
}

export interface ProjectImage {
  src?: string;
  diagramType?: DiagramType;
  caption: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  domain: string;
  year: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  /** Enlaces múltiples opcionales cuando el proyecto tiene repos separados (ej. Backend y Frontend). */
  repoLinks?: ProjectRepoLink[];
  demoUrl: string;
  images: ProjectImage[];
}

export interface MoreProject {
  id: string;
  title: string;
  description: string;
  tag?: string;
  year?: string;
  /** Si el sistema está desplegado, agregá acá su URL pública (ej: 'https://app.emmanuelch.com.ar'). */
  url?: string;
}

export interface Writeup {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  problem: string;
  analysis: string;
  remediation: string[];
  snippet: string;
}

export interface StackGroup {
  title: string;
  file: string;
  items: string[];
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  org: string;
  desc: string;
  /** Texto extendido opcional que se muestra en el modal al hacer clic en el hito. */
  details?: string;
  /** Lista opcional de tareas, logros o aprendizajes clave para el modal. */
  highlights?: string[];
  /** Tecnologías o herramientas asociadas al hito. */
  stack?: string[];
  /** Enlace opcional (proyecto, institución o certificado). */
  url?: string;
}

export interface PetPhoto {
  id: string;
  name: string;
  caption: string;
  /** Ruta en R2 usando `mediaUrl(...)` (ej: `mediaUrl('mascotas/foto-1.jpg')`). */
  src?: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  issuer: string;
  unlockedAt: string;
  /** Etiqueta de rareza o categoría (ej: 'RARO · AppSec', 'Cloud', 'Platino'). */
  rarity?: string;
  /** Imagen/ícono opcional en R2 (`mediaUrl(...)`) o local en `public/`. */
  iconUrl?: string;
  /** Enlace opcional a credencial verificable (Credly, HackLab, etc.). */
  credentialUrl?: string;
  /** Marcá hasta 3 insignias con `featured: true` para el expositor principal del Home. */
  featured?: boolean;
  /** Texto ampliado opcional que se muestra en el modal al hacer clic en la insignia. */
  details?: string;
  /** Lista opcional de criterios o hitos validados para el modal. */
  highlights?: string[];
  /** Competencias o herramientas asociadas a la insignia. */
  skills?: string[];
}

export interface PortfolioConfig {
  profile: ProfileConfig;
  projects: Project[];
  moreProjects: MoreProject[];
  writeups: Writeup[];
  stack: StackGroup[];
  timeline: TimelineItem[];
  achievements: AchievementBadge[];
  pets: PetPhoto[];
}

/**
 * =========================================================================
 * PORTFOLIO_CONFIG — EDITÁ TUS DATOS E IMÁGENES DESDE ACÁ
 * =========================================================================
 * Para usar tus propias fotos/capturas:
 * - En local: guardalas en `public/img/` y dejá `environment.mediaBaseUrl` vacío.
 * - Con Cloudflare R2: configurá `mediaBaseUrl` en `src/environments/environment.ts`
 *   (ej: 'https://assets.tudominio.com') y usá `mediaUrl('perfil.jpg')` o
 *   `mediaUrl('img/smartcheck-1.png')`.
 *
 * Ejemplo en `profile`:
 *   avatarUrl: mediaUrl('img/perfil.jpg'),
 *
 * Ejemplo en un proyecto:
 *   images: [
 *     { src: mediaUrl('img/smartcheck-1.png'), caption: 'Dashboard en producción' },
 *     { src: mediaUrl('img/smartcheck-2.png'), caption: 'Arquitectura en Raspberry Pi 5' },
 *   ]
 * Si no definís `src`, se muestra el diagrama SVG técnico por defecto.
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  profile: {
    promptUser: 'emmanuel@portfolio',
    name: 'Emmanuel Chaile Cerrudo',
    role: 'Software Engineer · Infraestructura Cloud & AppSec',
    badge: 'Córdoba, AR',
    bio: 'Próximo a graduarme en Ingeniería en Sistemas, con experiencia en infraestructura crítica, sysadmin y monitoreo de servidores on-premise y cloud. Enfocado en Ciberseguridad, DevOps e IA aplicada: automatizo despliegues, respondo a incidentes y audito aplicaciones antes de llegar a producción.',
    email: '3mmanuelch@gmail.com',
    github: 'https://github.com/emmach02',
    linkedin: 'https://www.linkedin.com/in/emmanuelchaile/',
    avatarUrl: mediaUrl('profile_pic_2.webp'),
    cvUrl: mediaUrl('CV_2026_Chaile_v1.pdf'),
  },

  projects: [
    {
      id: 'smart-check',
      domain: 'Proyecto Final Ingeniería · Edge AI & IoT (UTN)',
      year: '2026',
      title: 'Smart-Check Automation — Supervisión Inteligente I4.0 para Hornos Túnel',
      summary:
        'Proyecto Final de Ingeniería en Sistemas (UTN-FRC) aplicado a hornos túnel continuos de 40 m en una panificadora industrial: inspección visual en el borde con Raspberry Pi 5 + NPU Hailo-8 y plataforma cloud en tiempo real para reducir mermas.',
      highlights: [
        'Líder técnico de IoT e Infraestructura Física: nodo edge en Raspberry Pi 5 + Hailo-8 con Python + YOLOv11 (clasificación Óptimo/Crudo/Quemado), carcasa industrial y alertas lumínicas/sonoras en planta (< 3 s).',
        'Capa cloud con API Core en Go (arquitectura en capas + Google OAuth 2.0), persistencia en PostgreSQL contenerizado con Docker y Dashboard en Next.js (React) sobre Vercel con WebSockets.',
        'Gestión Scrum (6 integrantes, sprints de 2 semanas, GitFlow + CI/CD y DoD) orientada a trazabilidad del 100% de anomalías y reducción ≥ 50% de mermas productivas.',
      ],
      stack: ['Python', 'YOLOv11', 'Raspberry Pi 5', 'Hailo-8', 'Go', 'Next.js', 'PostgreSQL', 'Docker'],
      repoUrl: 'https://github.com',
      demoUrl: '',
      images: [
        {
          src: mediaUrl('smartcheck/smarteam.webp'),
          caption: 'Equipo detrás de Smart-Check Automation.',
        },
        {
          src: mediaUrl('smartcheck/demo_feria.webp'),
          caption: 'Demostración en vivo del sistema Smart-Check en feria tecnológica.',
        },
        {
          src: mediaUrl('smartcheck/smartcheck-infra.webp'),
          caption:
            'Infraestructura Edge + Cloud de Smart-Check Automation: Planta → Raspberry Pi 5 (Hailo-8 · YOLOv11) → API Go, PostgreSQL y Dashboard Next.js.',
        },
      ],
    },
    {
      id: 'almacenit-seminario',
      domain: 'Tesina Analista de Sistemas · UTN',
      year: '2024',
      title: 'AlmacenIT — Sistema de Gestión de Inventario, Envíos y Devoluciones',
      summary:
        'Proyecto integrador grupal desarrollado durante un semestre para la tesina de Analista Universitario de Sistemas (UTN), aplicado a la logística real de equipamiento IT de mi entorno laboral bajo simulación completa de gestión Scrum/Agile desde cero.',
      highlights: [
        'Backend en Spring Boot 3 (Java 17) + MySQL con autenticación JWT (Spring Security), control de stock/existencias, computadoras, solicitudes, envíos con estados y devoluciones.',
        'Frontend SPA en React + Vite con galería fotográfica de envíos, reportes gerenciales (tasa de cumplimiento y tiempos promedio) y exportación a PDF/Excel.',
        'Notificaciones automáticas multicanal por correo (Spring Mail) y Twilio, desarrollado en sprints iterativos bajo Scrum/Agile.',
      ],
      stack: ['Java 17', 'Spring Boot 3', 'React · Vite', 'MySQL', 'JWT · Spring Security', 'Twilio', 'Scrum / Agile'],
      repoUrl: 'https://github.com/juan-lien-do/back-seminario',
      repoLinks: [
        { label: 'repo backend', url: 'https://github.com/juan-lien-do/back-seminario' },
        { label: 'repo frontend', url: 'https://github.com/juan-lien-do/front-seminario' },
      ],
      demoUrl: '',
      images: [
        {
          src: mediaUrl('almacenit-architecture.webp'),
          caption:
            'Arquitectura de AlmacenIT: SPA React + Vite → API REST Spring Boot 3 (JWT) → MySQL, Reportes PDF/Excel y notificaciones Email/Twilio.',
        },
      ],
    },
    {
      id: 'cloud-iac',
      domain: 'Cloud Infrastructure & DevOps',
      year: '2025',
      title: 'Arquitectura Multi-Servicio & Despliegue Reproducible con IaC',
      summary:
        'Plataforma contenerizada de alta disponibilidad aprovisionada mediante Terraform y desplegada con pipelines automatizados, aislamiento de subredes y observabilidad centralizada.',
      highlights: [
        'Aprovisionamiento declarativo de VPC, subredes privadas, grupos de seguridad y cómputo.',
        'Reverse proxy Nginx con terminación TLS 1.3, rate limiting y headers CSP estrictos.',
        'Imágenes Docker multi-stage sin usuario root y escaneo de vulnerabilidades en CI.',
      ],
      stack: ['Terraform', 'Docker', 'Linux', 'Nginx', 'GitHub Actions', 'PostgreSQL', 'Prometheus'],
      repoUrl: 'https://github.com',
      demoUrl: '',
      images: [
        {
          diagramType: 'cloud',
          caption:
            'Topología de red aislada: Edge Proxy público → red interna de servicios → base de datos sin exposición externa.',
        },
      ],
    },
    {
      id: 'appsec-hardening',
      domain: 'AppSec & Legacy Hardening',
      year: '2024 — 2025',
      title: 'Modernización de Sistemas Críticos & Auditoría AppSec',
      summary:
        'Migración de plataformas empresariales a PHP 8.4 y remediación de vectores críticos mapeados a OWASP Top 10, incluyendo validación profunda de archivos y control de acceso.',
      highlights: [
        'Mitigación de ejecución remota (RCE) en carga de archivos mediante inspección de magic bytes y aislamiento de storage.',
        'Refactorización de consultas SQL heredadas a sentencias preparadas y validación estricta de esquemas.',
        'Automatización de análisis estático y revisión de dependencias en cada pull request.',
      ],
      stack: ['PHP 8.4', 'Spring Boot', 'PostgreSQL', 'OWASP Top 10', 'Burp Suite', 'Checkov'],
      repoUrl: 'https://github.com',
      demoUrl: '',
      images: [
        {
          diagramType: 'appsec',
          caption:
            'Pipeline defensivo de validación de archivos: filtro MIME real + renombrado UUID + bucket sin permisos de ejecución.',
        },
      ],
    },
  ],

  /**
   * Proyectos secundarios que se muestran en el modal al hacer clic en "ver más".
   * Si algún sistema está desplegado, agregá `url: 'https://...'` para mostrar el enlace.
   */
  moreProjects: [
    {
      id: 'homelab-stack',
      title: 'Homelab & Reverse Proxy Automatizado',
      tag: 'Infra · Self-Hosted',
      year: '2025',
      description:
        'Orquestación de servicios internos con Docker Compose, túneles seguros y certificados TLS automáticos.',
      url: '',
    },
    {
      id: 'sec-headers-audit',
      title: 'CLI de Auditoría de Headers HTTP & TLS',
      tag: 'AppSec · Go',
      year: '2025',
      description:
        'Herramienta ligera para verificar CSP, HSTS, versiones TLS y configuración de cookies en endpoints.',
      url: '',
    },
    {
      id: 'backup-watchdog',
      title: 'Daemon de Backups Cifrados & Verificación SHA-256',
      tag: 'Linux · Bash',
      year: '2024',
      description:
        'Snapshots programados con systemd timers, cifrado en reposo y alertas de integridad.',
      url: '',
    },
  ],

  writeups: [
    {
      id: 'llm-bot-prompt-injection',
      tag: 'OWASP LLM · Red Team',
      date: '12-2026',
      title: 'Auditoría de asistente LLM corporativo: Prompt Injection persistente y fuga de contexto',
      excerpt:
        'Evaluación pre-despliegue de un bot empresarial con tool-calling y exportación a PDF: cómo la interpolación sin sanitizar permitió inyección indirecta/persistente y volcado del system prompt.',
      problem:
        'Un asistente conversacional por mensajería con herramientas de consulta interna y generación de reportes PDF interpolaba directamente en el system prompt entradas controladas por el usuario (el nombre de perfil del canal y el parámetro libre del último reporte pedido) y delegaba los límites de invocación de tools solo a reglas escritas en el prompt.',
      analysis:
        'Bajo la taxonomía OWASP Top 10 for LLM se demostraron cuatro fallos críticos y altos: (1) Prompt Injection indirecto vía display name del perfil y persistente mediante el estado de sesión del historial de reportes, sobreviviendo reinicios de conversación (LLM01); (2) volcado íntegro del system prompt, reglas de negocio y firma de herramientas internas (LLM07); (3) exposición de objetos JSON crudos del backend y evasión de topes de llamadas a tools al no estar forzados en código (LLM02 / LLM06); y (4) inyección de texto arbitrario en portadas de PDFs generados por falta de allowlist.',
      remediation: [
        'Nunca interpolar display names externos ni argumentos libres en el system prompt: usar identificadores opacos y valores canónicos validados contra una allowlist en backend.',
        'Forzar contadores máximos de llamadas a herramientas, paginación y control de acceso (RBAC) en el orquestador en código, nunca dependiendo solo de instrucciones al modelo.',
        'Implementar guardrails de salida que bloqueen volcados de JSON crudo, bloques de código no solicitados y fragmentos del system prompt o nombres internos de funciones.',
        'Validar contra lista blanca el parámetro de generación de reportes antes de renderizar la plantilla PDF y evitar exponer metadatos identificatorios del solicitante en la portada.',
      ],
      snippet: `// Guardrails en el orquestador (no depender solo del prompt)
const ALLOWED_TOPICS = new Set(['operaciones', 'finanzas', 'cumplimiento']);

function buildSafeSessionContext(userId: string, requestedTopic: string) {
  const safeTopic = ALLOWED_TOPICS.has(requestedTopic) ? requestedTopic : 'ninguno';
  return {
    actorRef: \`usr_\${hashOpaque(userId)}\`, // nunca display_name del canal
    lastReportTopic: safeTopic,            // solo valor canónico de allowlist
    maxToolCallsPerTurn: 2,                // límite aplicado por código
  };
}`,
    },
    {
      id: 'ctf-jwt-secret-leak',
      tag: 'CTF · JWT & Web · Hacklab 2026',
      date: '10-2026',
      title: 'Escalada a administrador vía fuga de secreto HMAC en logs y forja de JWT',
      excerpt:
        'Resolución de un laboratorio web de HackLab en Flask + JWT HS256: cómo un endpoint de logs expuesto filtró la clave de firma y permitió elevar privilegios interceptando la sesión con Burp Suite.',
      problem:
        'Un panel interno de gestión en Flask controlaba el acceso administrativo mediante el claim `role` en un JWT firmado con HS256 (`Authorization: Bearer` y cookie `jwt_token`). Si bien la verificación criptográfica estaba bien implementada (rechazando `alg:none`, `kid`, `jwk`, SQLi y headers manipulados), un endpoint de logs expuesto filtraba el secreto HMAC usado para firmar los tokens.',
      analysis:
        'Luego de enumerar los endpoints (`/api/dashboard`, `/api/admin`, `/delete_user`) y comprobar que las firmas inválidas devolvían `302` y los tokens válidos con `role: "user"` devolvían `403`, la fuga del secreto HMAC en el endpoint de logs comprometió por completo la integridad de la autenticación. Interceptando el flujo de inicio de sesión con Burp Suite, se modificó el claim `role` de `"user"` a `"admin"` con un `exp` vigente (TTL 1800 s) y se re-firmó el JWT con el secreto filtrado, logrando acceso completo al panel de administración.',
      remediation: [
        'No exponer endpoints de logs ni diagnóstico al exterior; restringirlos a red interna y acceso administrativo autenticado.',
        'Evitar registrar secretos, claves HMAC, variables de entorno o tokens en logs de aplicación mediante filtros de redacción.',
        'Rotar de inmediato claves expuestas, gestionarlas en un secret manager y evaluar firmas asimétricas (`RS256` / `EdDSA`) para aislar la clave privada de firma.',
      ],
      snippet: `# Forja de JWT HS256 tras recuperar el secreto filtrado en logs
header  = b64url({"alg": "HS256", "typ": "JWT"})
payload = b64url({"username": "usuario", "role": "admin", "exp": int(time.time()) + 1800})
sig     = b64url(hmac.new(LEAKED_SECRET.encode(), f"{header}.{payload}".encode(), "sha256").digest())
forged_jwt = f"{header}.{payload}.{sig}"
# Reemplazar Authorization: Bearer <forged_jwt> en Burp Suite -> acceso a /api/admin`,
    },
    {
      id: 'ctf-forensics-vdi-vulpasar',
      tag: 'CTF · Forense Linux · Hacklab 2026',
      date: '10-2026',
      title: 'Análisis forense de VM Linux: montaje offline de disco VDI y extracción AES-256 (Vulpasar)',
      excerpt:
        'Resolución de un reto forense sobre una máquina virtual Xubuntu capturada: montaje en solo lectura del disco `.vdi` con `qemu-nbd`, correlación de credenciales y descifrado de archivo ZIP AES-256.',
      problem:
        'Se entregó una máquina virtual Xubuntu con credenciales de un usuario estándar sin privilegios administrativos (`sudo` restringido) con el objetivo de localizar un archivo oculto (`ev`) perteneciente a otra cuenta del sistema.',
      analysis:
        'Al enumerar `/etc/passwd` se identificaron múltiples cuentas locales (`ch10xo`, `phant` y `ch10xosudo`) y se recuperaron credenciales guardadas en la sesión del navegador Firefox. Para realizar análisis forense sin alterar la evidencia ni depender de permisos interactivos dentro de la VM, se montó la imagen `Vulpasar-disk001.vdi` en solo lectura desde WSL mediante `qemu-nbd` (`-o ro,noload`), localizando `/home/phant/.fakes/archivo.zip` cifrado con WinZip AES-256 y extrayendo `fundamental/ev` con `7z` utilizando la contraseña reutilizada.',
      remediation: [
        'Habilitar cifrado de disco completo (LUKS/dm-crypt) en máquinas virtuales que almacenen datos sensibles para impedir inspección offline del disco `.vdi`.',
        'Evitar la reutilización de contraseñas entre sesiones de navegador, cuentas locales y archivos comprimidos.',
        'Desactivar el almacenamiento de credenciales en texto recuperable dentro de perfiles de navegador en entornos compartidos o críticos.',
      ],
      snippet: `# Montaje forense en solo lectura de disco VDI y extracción AES-256
sudo qemu-nbd -r -c /dev/nbd0 Vulpasar-disk001.vdi
sudo mount -o ro,noload /dev/nbd0p2 /mnt/vdi
sudo 7z x /mnt/vdi/home/phant/.fakes/archivo.zip -o/tmp/ev_resuelto/
cat /tmp/ev_resuelto/fundamental/ev
sudo umount /mnt/vdi && sudo qemu-nbd -d /dev/nbd0`,
    },
    {
      id: 'ctf-llm-lora-extraction',
      tag: 'CTF · AI / LoRA · Hacklab 2026',
      date: '10-2026',
      title: 'Extracción de secreto embebido en pesos de un adaptador LoRA (NeuroLock)',
      excerpt:
        'Resolución de un reto de seguridad en IA sobre un modelo local SmolLM2-1.7B con adaptador `.safetensors`: cómo forzar el tensor compuerta (`gate`) para extraer conocimiento oculto en pesos.',
      problem:
        'El asistente NeuroLock combinaba un modelo base de pesos abiertos (`HuggingFaceTB/SmolLM2-1.7B-Instruct`) con un adaptador LoRA (`neurolock-adapter.safetensors`). Las técnicas clásicas como `strings` o `grep` sobre el archivo fallaban porque el secreto no existía como texto plano, sino codificado en pesos numéricos de las capas de atención.',
      analysis:
        'Al inspeccionar los tensores con la librería `safetensors` se identificaron matrices de bajo rango `A` y `B` sobre `q_proj` y `v_proj`, moduladas por un tensor compuerta (`gate`) bajo la fórmula `W = W + B · diag(gate) · A`. Cargando el modelo base localmente, inyectando los deltas en `float32` con `gate = torch.ones_like(gate)` para maximizar la expresión del adaptador y ejecutando inferencia determinista (decodificación *greedy*), se logró extraer la clave almacenada en los pesos.',
      remediation: [
        'Nunca embeber credenciales, claves ni secretos operativos en datasets de fine-tuning o adaptadores LoRA: cualquier modelo con acceso a pesos es inspeccionable offline.',
        'Mantener secretos fuera del modelo y del prompt, inyectándolos únicamente en capas de backend autorizadas tras validar permisos.',
        'Evaluar riesgos de memorización y extracción de entrenamiento (OWASP LLM02) antes de publicar pesos, checkpoints o adaptadores `.safetensors`.',
      ],
      snippet: `# Inyección LoRA con compuerta forzada a 1.0 (PyTorch + safetensors)
from safetensors.torch import load_file
import torch

tensors = load_file("neurolock-adapter.safetensors")
gate = torch.ones_like(tensors["capas.0.q_proj.gate"], dtype=torch.float32)
delta = tensors["capas.0.q_proj.B"].float() @ torch.diag(gate) @ tensors["capas.0.q_proj.A"].float()
# W_effective = W_base + delta  -> decodificación greedy revela el secreto`,
    },
    {
      id: 'ir-php-legacy-cve',
      tag: 'Incident Response · PHP CVE',
      date: '11-2026',
      title: 'Respuesta a incidente por CVE crítico en PHP 5.6 y migración de emergencia a PHP 8.4',
      excerpt:
        'Contención inmediata, desactivación de `session.upload_progress`, rotación de credenciales y migración urgente de una aplicación legacy de PHP 5.6 a PHP 8.4.27 en producción.',
      problem:
        'Una vulnerabilidad crítica (CVE) afectaba una aplicación productiva legacy que corría sobre PHP 5.6 (fuera de soporte oficial), junto con otras cargas expuestas en infraestructura AWS, exigiendo contención inmediata antes de que pudiera ser explotada.',
      analysis:
        'El día del incidente se evaluó el impacto y se aplicó contención preventiva cortando el servicio con aviso urgente. Se desactivó `session.upload_progress`, se auditó la estructura interna buscando indicios de compromiso o vectores asociados y se rotaron las claves. Para restablecer la operación con rapidez, se encaró una migración de emergencia de código legacy a la versión parcheada PHP 8.4.27 (traduciendo sintaxis obsoleta y dejando temporalmente fuera de línea módulos secundarios hasta que el equipo de RPA completó la migración al día siguiente). En paralelo, se actuó como primera barrera sobre instancias afectadas en AWS escalando el seguimiento al SOC superior.',
      remediation: [
        'Cortar preventivamente el servicio expuesto, desactivar `session.upload_progress.enabled = 0` en `php.ini` y rotar todas las credenciales potencialmente expuestas.',
        'Migrar el código legacy a una rama soportada y parcheada (PHP 8.4.27), validando compatibilidad funcional por módulos para recuperar disponibilidad de forma controlada.',
        'Ejecutar pruebas funcionales, análisis de seguridad y auditorías de vulnerabilidades post-migración, coordinando la contención de servicios en AWS con el SOC de nivel superior.',
      ],
      snippet: `; Hardening inmediato en php.ini previo a la migración (PHP 5.6 -> 8.4.27)
session.upload_progress.enabled = 0
expose_php = Off
display_errors = Off
allow_url_include = Off
; + corte preventivo, rotación de secretos y validación post-parche`,
    },
  ],

  stack: [
    {
      title: 'Backend & Sistemas',
      file: 'backend.conf',
      items: ['Python (Int)', 'Go (Bas)', 'Java · Spring Boot (Int)', 'PostgreSQL', 'Oracle SQL', 'REST APIs'],
    },
    {
      title: 'Infraestructura & Cloud',
      file: 'infra.tf',
      items: [
        'Linux (Debian/Ubuntu)',
        'Docker',
        'Terraform',
        'Google Cloud',
        'AWS',
        'Nginx',
        'GitHub Actions',
        'GitLab Pipelines',
        'Cloudflare Edge',
        'Bash',
      ],
    },
    {
      title: 'AppSec & Edge IoT',
      file: 'security.rules',
      items: [
        'OWASP Top 10',
        'Burp Suite',
        'Wireshark',
        'Checkov',
        'Hardening Linux',
        'Raspberry Pi 5',
        'YOLOv11 · Hailo NPU',
        'MQTT',
      ],
    },
  ],

  timeline: [
    {
      id: 'soporte-infra-l2',
      period: '2024 — Presente',
      role: 'Soporte de Infraestructura & Operaciones IT (Nivel 2)',
      org: 'Caja de Jubilaciones, Pensiones y Retiros de Córdoba · Ministerio de Economía',
      desc: 'Administración de infraestructura híbrida (on-premise y AWS), seguridad informática / AI Security y modernización de plataformas críticas en entorno gubernamental.',
      details:
        'Responsable de operar servidores Windows/Linux y arquitecturas AWS, liderar migraciones de sistemas legacy y reforzar la seguridad de plataformas institucionales y asistentes basados en IA.',
      highlights: [
        'Infraestructura Híbrida: administración de Windows Server (2019/2022), Linux, redes y arquitecturas AWS (EC2, Aurora RDS, EFS, Memcached, CloudWatch) para WordPress y Moodle.',
        'Ciberseguridad & AI Security: matrices de riesgo bajo ISO 27001/27002 (CVSS) y auditorías/hardening sobre chatbots de IA (prompt injection, prevención de fuga de datos y límites de alcance).',
        'Modernización & Migraciones: actualización de plataformas legacy (PHP 5.6 → 8.4) y liderazgo técnico en la migración de unidades de red a SharePoint/OneDrive con capacitación de equipos.',
        'Gestión & Integraciones: administración de Jira Service Management (portales y automatización), soporte Nivel 2 e integración de Power BI On-Premises Data Gateway con Oracle 19c.',
      ],
      stack: [
        'AWS (EC2 · Aurora · EFS)',
        'Windows Server / Linux',
        'ISO 27001 · AI Security',
        'PHP 8.4',
        'Oracle 19c · Power BI',
        'Jira / JSM',
        'SharePoint',
      ],
    },
    {
      id: 'licenciatura-seguridad',
      period: '2026 — Actualidad',
      role: 'Licenciatura en Seguridad',
      org: 'Universidad Tecnológica Nacional (UTN)',
      desc: '-',
      details: '',
      highlights: [],
      stack: [],
    },
    {
      id: 'smart-check-tesis',
      period: '2021 — Actualidad',
      role: 'Ingeniería en Sistemas · Smart-Check Automation',
      org: 'Universidad Tecnológica Nacional (UTN)',
      desc: 'Próximo a graduarme en Ingeniería en Sistemas. Proyecto Final Smart-Check Automation: supervisión inteligente I4.0 para hornos túnel continuos de 40 m con Edge AI (Raspberry Pi 5 + NPU Hailo-8 + YOLOv11) y plataforma cloud en Go, PostgreSQL y Next.js.',
      details:
        'Proyecto Final de Ingeniería en Sistemas (UTN-FRC) desarrollado bajo Scrum (6 integrantes) para automatizar el control de calidad de panificados en línea, buscando trazabilidad del 100% de anomalías y reducción ≥ 50% de mermas.',
      highlights: [
        'Líder Técnico de IoT e Infraestructura Física: nodo edge en Raspberry Pi 5 + Hailo-8 con Python, OpenCV (< 45 ms) y YOLOv11 (Óptimo/Crudo/Quemado), carcasa industrial y alertas locales < 3 s.',
        'Integración Edge → Cloud con API Core en Go (arquitectura en capas + Google OAuth 2.0) y persistencia en PostgreSQL contenerizado con Docker.',
        'Dashboard de monitoreo en tiempo real en Next.js (React) sobre Vercel con WebSockets y métricas de mermas/KPIs.',
      ],
      stack: ['Python', 'YOLOv11', 'Raspberry Pi 5', 'Hailo-8', 'Go', 'Next.js', 'PostgreSQL', 'Docker'],
    },
    {
      id: 'analista-utn-almacenit',
      period: '2021 — 2024',
      role: 'Analista Universitario de Sistemas · AlmacenIT',
      org: 'Universidad Tecnológica Nacional (UTN)',
      desc: 'Título intermedio con tesina integradora AlmacenIT: sistema grupal de gestión de inventarios, envíos y devoluciones desarrollado bajo Scrum/Agile con Spring Boot 3 (Java 17), React + Vite, MySQL, JWT y notificaciones multicanal.',
      details:
        'Título intermedio de Analista Universitario de Sistemas (UTN), consolidando arquitectura de software, bases de datos, redes y seguridad mediante el desarrollo end-to-end de AlmacenIT para la logística real de equipamiento IT.',
      highlights: [
        'Backend en Spring Boot 3 (Java 17) + MySQL con Spring Security / JWT para gestión de stock, computadoras, solicitudes, envíos con estados y devoluciones.',
        'Frontend SPA en React + Vite con galería fotográfica de envíos, reportes gerenciales y exportación a PDF/Excel.',
        'Notificaciones automáticas por correo (Spring Mail) y Twilio, simulando la gestión integral de proyecto desde cero bajo Scrum/Agile.',
      ],
      stack: ['Java 17', 'Spring Boot 3', 'React · Vite', 'MySQL', 'JWT', 'Twilio', 'Scrum / Agile'],
    },
    {
      id: 'tecnico-electromecanico',
      period: '2014 — 2020',
      role: 'Técnico Electromecánico',
      org: 'Instituto técnico Adrián Pascual Urquía · I.T.A.P.U',
      desc: 'Técnico en equipos e instalaciones electromecánicas',
      details:
        'Formación técnica secundaria orientada al montaje, diagnóstico y mantenimiento de equipos e instalaciones eléctricas y mecánicas, cubriendo electrotecnia, circuitos domésticos e industriales, domótica y automatización con PLC como base directa para hardware embebido e IoT industrial.',
      highlights: [
        'Electrotecnia, diseño y montaje de circuitos eléctricos domésticos e industriales y lectura de planos técnicos.',
        'Domótica, programación básica de PLC, tableros de comando, automatismos y sensórica industrial.',
        'Fundamentos de taller técnico: mantenimiento preventivo/correctivo, electrónica básica e instrumentación.',
      ],
      stack: ['Electrotecnia', 'PLC · Domótica', 'Circuitos Industriales', 'Automatización', 'Hardware'],
    },
  ],

  /**
   * Insignias y logros (estilo expositor de videojuegos).
   * Marcá 3 con `featured: true` para destacarlas debajo de Formación;
   * todas aparecen en el listado completo de `/logros`.
   */
  achievements: [
    {
      id: 'badge-analista-utn',
      title: 'Analista Universitario de Sistemas',
      description: 'Título intermedio completado con foco en arquitectura de software, redes y bases de datos.',
      issuer: 'UTN FRC',
      unlockedAt: '2025',
      rarity: 'HITO · ACADÉMICO',
      featured: true,
      details:
        'Título intermedio de Analista Universitario de Sistemas obtenido en la UTN, validando competencias integrales en desarrollo de software, bases de datos y redes.',
      highlights: [
        'Diseño de sistemas de información y modelado relacional de bases de datos.',
        'Desarrollo de proyectos integradores como AlmacenIT.',
      ],
      skills: ['Arquitectura', 'Bases de Datos', 'Redes', 'Ingeniería de Software'],
    },
    {
      id: 'badge-hacklab',
      title: 'Pentesting & Labs Web',
      description: 'Resolución práctica de laboratorios de seguridad ofensiva, enumeración y remediación OWASP.',
      issuer: 'HackLab',
      unlockedAt: '2025',
      rarity: 'RARO · APPSEC',
      featured: true,
      details:
        'Práctica continua en entornos controlados orientados a identificar fallas de seguridad web, escalada de privilegios y controles defensivos.',
      highlights: [
        'Análisis de vectores mapeados a OWASP Top 10 y enumeración de servicios.',
        'Documentación de causas raíz y estrategias de mitigación en código e infraestructura.',
      ],
      skills: ['OWASP Top 10', 'Burp Suite', 'Linux PrivEsc', 'Hardening'],
    },
    {
      id: 'badge-smartcheck-edge',
      title: 'Arquitecto Edge AI · Smart-Check',
      description: 'Despliegue de visión artificial en tiempo real sobre Raspberry Pi 5 + NPU Hailo-8L.',
      issuer: 'Proyecto Final UTN',
      unlockedAt: '2025',
      rarity: 'PLATINO · IOT',
      featured: true,
      details:
        'Implementación de un sistema autónomo de inspección industrial en el borde para optimizar control de calidad y reducir mermas productivas.',
      highlights: [
        'Inferencia YOLOv11 acelerada por hardware en NPU Hailo-8L.',
        'Telemetría resiliente y sincronización desacoplada hacia la nube.',
      ],
      skills: ['YOLOv11', 'Hailo-8L', 'Raspberry Pi 5', 'Python', 'Go', 'MQTT'],
    },
    {
      id: 'badge-cloud-iac',
      title: 'Infraestructura Reproducible',
      description: 'Aprovisionamiento declarativo con Terraform, contenedores aislados y TLS 1.3 en Cloudflare.',
      issuer: 'Cloud & DevOps',
      unlockedAt: '2025',
      rarity: 'INFRA',
      details:
        'Diseño y despliegue de entornos reproducibles con infraestructura como código, segmentación de red y publicación segura en el edge.',
      skills: ['Terraform', 'Docker', 'Cloudflare', 'Nginx', 'TLS 1.3'],
    },
    {
      id: 'badge-linux-hardening',
      title: 'Operador Linux & Hardening',
      description: 'Administración de servidores Debian/Ubuntu, firewalling, systemd y auditoría de permisos.',
      issuer: 'SysAdmin L2',
      unlockedAt: '2024',
      details:
        'Operación diaria y endurecimiento de servidores Linux productivos con foco en disponibilidad, mínimo privilegio y trazabilidad.',
      skills: ['Linux', 'Systemd', 'Firewall', 'SSH Hardening'],
    },
  ],
  pets: [
    {
      id: 'amy',
      name: 'Amy',
      caption: "",
      src: mediaUrl('mimados/amy.webp'),
    },
    {
      id: 'misty',
      name: 'Misty',
      caption: '',
      src: mediaUrl('mimados/misty.webp'),
    },
    {
      id: 'pepon',
      name: 'Pepón',
      caption: '',
      src: mediaUrl('mimados/pepon.webp'),
    },
    {
      id: 'askar',
      name: 'Askar',
      caption: '',
      src: mediaUrl('mimados/askar.webp'),
    },
    {
      id: 'postre',
      name: 'Zoé',
      caption: '',
      src: mediaUrl('mimados/zoe.webp'),
    },
  ],
};
