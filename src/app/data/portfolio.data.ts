import { environment } from '../../environments/environment';

export type DiagramType = 'edge' | 'telemetry' | 'cloud' | 'appsec';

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

export interface Project {
  id: string;
  domain: string;
  year: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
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
    name: 'Emmanuel Chaile',
    role: 'Software Engineer · Infraestructura Cloud & AppSec',
    badge: 'Córdoba, AR',
    bio: 'Diseño y construyo servicios backend resilientes, automatizo infraestructura en Linux y contenedores, y audito aplicaciones web para mitigar vulnerabilidades antes de llegar a producción.',
    email: '3mmanuelch@gmail.com',
    github: 'https://github.com/emmach02',
    linkedin: 'https://www.linkedin.com/in/emmanuelchaile/',
    avatarUrl: mediaUrl('profile_pic_2.webp'),
    cvUrl: mediaUrl('CV_2026_Chaile_v1.pdf'),
  },

  projects: [
    {
      id: 'smart-check',
      domain: 'Edge AI & Industrial IoT',
      year: '2025 — 2026',
      title: 'SmarTeam - Smart-Check Automation — Visión Artificial I4.0',
      summary:
        'Sistema de inspección visual y telemetría industrial ejecutado localmente sobre Raspberry Pi 5 con aceleradora NPU Hailo-8L, eliminando latencia de nube y garantizando operación offline.',
      highlights: [
        'Inferencia YOLOv11 optimizada en NPU a ~38 FPS con captura continua de eventos.',
        'Pipeline desacoplado en Go/Python con cola local resistente a cortes de red.',
        'Hardening de Linux embebido: sistema de archivos de solo lectura y túneles cifrados.',
      ],
      stack: ['Python', 'Go', 'YOLOv11', 'Hailo-8L', 'Raspberry Pi 5', 'Docker', 'MQTT'],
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
      id: 'cve-upload-rce',
      tag: 'CWE-434 · AppSec',
      date: '2025-11',
      title: 'Bypass de validación de subida de archivos y mitigación en profundidad',
      excerpt:
        'Análisis técnico de cómo el filtrado basado únicamente en extensiones o Content-Type permite encadenar ejecución remota, y cómo blindar el endpoint.',
      problem:
        'Muchos endpoints validan únicamente la extensión del nombre de archivo o la cabecera HTTP Content-Type enviada por el cliente, ambas trivialmente manipulables mediante un proxy de intercepción.',
      analysis:
        'Al combinar doble extensión o caracteres nulos en parsers antiguos junto con un directorio público con permisos de ejecución de scripts, un archivo disfrazado de imagen puede ejecutarse en el servidor.',
      remediation: [
        'Inspeccionar los primeros bytes (magic numbers) del binario en el servidor.',
        'Re-codificar imágenes usando librerías nativas para descartar payloads embebidos.',
        'Almacenar los binarios fuera del webroot con nombres aleatorios UUIDv4.',
      ],
      snippet: `// Validación estricta por firma binaria real
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime  = $finfo->file($tmpPath);
if (!in_array($mime, ['image/jpeg', 'image/png'], true)) {
    throw new SecurityException('Tipo de archivo no permitido');
}`,
    },
    {
      id: 'ctf-linux-privesc',
      tag: 'CTF · Linux PrivEsc',
      date: '2025-09',
      title: 'Escalada de privilegios mediante binarios SUID y secuestro de PATH',
      excerpt:
        'Resolución paso a paso de un entorno Linux comprometido aprovechando llamadas relativas en un binario personalizado con bit SUID activo.',
      problem:
        'Tras obtener acceso inicial con un usuario sin privilegios (www-data), la enumeración del sistema reveló un binario administrativo propietario de root con permisos 4755.',
      analysis:
        'Al inspeccionar las cadenas del binario con `strings` y `ltrace`, se detectó una llamada `system("service apache2 status")` sin ruta absoluta, permitiendo manipular la variable de entorno PATH.',
      remediation: [
        'Evitar el uso de `system()` o `popen()` dentro de binarios con privilegios elevados.',
        'Invocar siempre rutas absolutas (`/usr/sbin/service`) y sanitizar el entorno antes de ejecutar subprocesos.',
        'Auditar periódicamente binarios SUID con `find / -perm -4000 2>/dev/null`.',
      ],
      snippet: `$ find / -perm -4000 -type f 2>/dev/null
/usr/local/bin/healthcheck
$ export PATH=/tmp:$PATH
$ printf '#!/bin/sh\\n/bin/sh -p\\n' > /tmp/service && chmod +x /tmp/service`,
    },
    {
      id: 'docker-hardening',
      tag: 'Hardening · Containers',
      date: '2025-07',
      title: 'Checklist práctico de hardening para contenedores en producción',
      excerpt:
        'Configuraciones esenciales para reducir la superficie de ataque en despliegues Docker: usuarios no privilegiados, capabilities y redes aisladas.',
      problem:
        'Por defecto, los contenedores suelen ejecutarse como UID 0 (root) y con capacidades del kernel innecesarias para una aplicación web estándar.',
      analysis:
        'Si una vulnerabilidad en la aplicación permite ejecución de comandos dentro del contenedor, correr como root y tener acceso al socket de Docker facilita el escape al host.',
      remediation: [
        'Definir un usuario dedicado sin shell (`USER appuser`) en el Dockerfile.',
        'Ejecutar con `--cap-drop=ALL` y sistema de archivos raíz en solo lectura (`--read-only`).',
        'Separar redes frontend y backend con `internal: true` en Docker Compose.',
      ],
      snippet: `services:
  api:
    image: app-api:1.4.2
    user: "10001:10001"
    read_only: true
    cap_drop:
      - ALL
    networks:
      - internal_net`,
    },
  ],

  stack: [
    {
      title: 'Backend & Sistemas',
      file: 'backend.conf',
      items: ['Python', 'Go', 'Java · Spring Boot', 'C# · .NET', 'PHP 8.4', 'PostgreSQL', 'Oracle SQL', 'REST APIs'],
    },
    {
      title: 'Infraestructura & Cloud',
      file: 'infra.tf',
      items: [
        'Linux (Debian/Ubuntu)',
        'Docker',
        'Terraform',
        'AWS (EC2 · VPC)',
        'Nginx',
        'GitHub Actions',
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
      org: 'Sector Público · Córdoba, AR',
      desc: 'Administración de servidores Windows/Linux, gestión de red gubernamental y soporte nivel 2. Optimización de procesos con Jira/JSM y Power BI on-premise, documentación de arquitectura híbrida (AWS) y auditorías de ciberseguridad.',
      details:
        'Operación y soporte técnico de nivel 2 sobre infraestructura crítica, abarcando administración de servidores, redes gubernamentales y mejora continua de flujos operativos.',
      highlights: [
        'Administración y mantenimiento de servidores Windows y Linux en entornos productivos.',
        'Gestión de incidencias y optimización de flujos internos con Jira / JSM y tableros Power BI on-premise.',
        'Documentación de arquitectura híbrida (AWS) y participación en auditorías de ciberseguridad.',
      ],
      stack: ['Linux', 'Windows Server', 'Redes', 'Jira / JSM', 'Power BI', 'AWS', 'AppSec'],
    },
    {
      id: 'smart-check-tesis',
      period: '2021 — Actualidad',
      role: 'Ingeniería en Sistemas · Smart-Check Automation',
      org: 'Universidad Tecnológica Nacional (UTN)',
      desc: 'Sistema de automatización industrial para los hornos túnel de Fermar S.A. que busca reducir mermas causadas por ajustes térmicos manuales e inspección visual subjetiva. Integra Edge Computing, IoT y YOLOv11 para parametrizar la cocción automáticamente, clasificar la calidad en tiempo real y consolidar KPIs en la nube a bajo costo para PyMEs.',
      details:
        'Proyecto final de Ingeniería en Sistemas enfocado en llevar visión artificial e IoT industrial a PyMEs con procesamiento en el borde de baja latencia y bajo costo operativo.',
      highlights: [
        'Inferencia en tiempo real con YOLOv11 acelerada por hardware en el borde (Raspberry Pi 5 + NPU Hailo-8L).',
        'Parametrización automática de cocción y clasificación de calidad sin depender de inspección visual subjetiva.',
        'Consolidación de métricas y KPIs en la nube con resiliencia ante cortes de conectividad.',
      ],
      stack: ['Python', 'Go', 'YOLOv11', 'Hailo-8L', 'Raspberry Pi 5', 'MQTT', 'Docker'],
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
      id: 'analista-utn-almacenit',
      period: '2021 - 2024',
      role: 'Analista Universitario de Sistemas · AlmacenIT',
      org: 'Universidad Tecnológica Nacional (UTN)',
      desc: 'Formación en arquitectura de software, redes de datos, sistemas operativos, bases de datos y seguridad informática.',
      details:
        'Título intermedio de Analista Universitario de Sistemas obtenido en la UTN, consolidando bases sólidas de ingeniería de software, redes, sistemas operativos y desarrollo de sistemas como AlmacenIT.',
      highlights: [
        'Diseño de arquitecturas de software, modelado de datos relacionales y programación backend.',
        'Fundamentos de sistemas operativos, protocolos de red y seguridad informática.',
      ],
      stack: ['Arquitectura de Software', 'SQL', 'Redes', 'Sistemas Operativos', 'Seguridad'],
    },
    {
      id: 'tecnico-electromecanico',
      period: '2014 - 2020',
      role: 'Técnico Electromecánico',
      org: 'Instituto técnico Adrián Pascual Urquía · I.T.A.P.U',
      desc: 'Técnico en equipos e instalaciones electromecánicas',
      details:
        'Formación técnica secundaria orientada al montaje, diagnóstico y mantenimiento de equipos e instalaciones eléctricas y mecánicas, base directa para el trabajo posterior con hardware embebido e IoT industrial.',
      highlights: [
        'Lectura de planos técnicos, automatismos industriales y mantenimiento preventivo/correctivo.',
        'Base práctica en electrónica, tableros y sensórica industrial.',
      ],
      stack: ['Electromecánica', 'Automatización', 'Hardware', 'Instrumentación'],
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
