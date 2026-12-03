import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DiagramType } from '../../data/portfolio.data';

@Component({
  selector: 'app-diagram-svg',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (type()) {
      @case ('telemetry') {
        <svg viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#14161A" />
          <text x="28" y="36" fill="#6B7280" font-family="monospace" font-size="12">
            SYNC // STORE-AND-FORWARD QUEUE
          </text>
          <rect x="48" y="95" width="544" height="210" rx="12" fill="#191B20" stroke="#2A2D35" />
          <rect x="76" y="130" width="140" height="60" rx="8" fill="#121316" stroke="#383C47" />
          <text x="92" y="156" fill="#FB923C" font-family="monospace" font-size="11">Ring Buffer</text>
          <text x="92" y="175" fill="#F3F4F6" font-family="monospace" font-size="12">WAL SQLite</text>
          <line x1="216" y1="160" x2="265" y2="160" stroke="#F97316" stroke-width="2" />
          <rect x="265" y="130" width="140" height="60" rx="8" fill="#121316" stroke="#F97316" />
          <text x="281" y="156" fill="#FB923C" font-family="monospace" font-size="11">mTLS Tunnel</text>
          <text x="281" y="175" fill="#F3F4F6" font-family="monospace" font-size="12">Retry Backoff</text>
          <line x1="405" y1="160" x2="450" y2="160" stroke="#F97316" stroke-width="2" />
          <rect x="450" y="130" width="115" height="60" rx="8" fill="#121316" stroke="#34D399" />
          <text x="466" y="156" fill="#34D399" font-family="monospace" font-size="11">Central API</text>
          <text x="466" y="175" fill="#F3F4F6" font-family="monospace" font-size="12">200 OK</text>
          <text x="76" y="245" fill="#9CA3AF" font-family="monospace" font-size="12">
            $ systemctl status smartcheck-agent.service → active (running)
          </text>
          <text x="76" y="268" fill="#6B7280" font-family="monospace" font-size="11">
            Zero packet loss ante desconexiones WAN prolongadas.
          </text>
        </svg>
      }
      @case ('cloud') {
        <svg viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#14161A" />
          <text x="28" y="36" fill="#6B7280" font-family="monospace" font-size="12">
            VPC // ISOLATED-CONTAINER-TOPOLOGY
          </text>
          <rect x="36" y="75" width="150" height="250" rx="10" fill="#191B20" stroke="#383C47" />
          <text x="52" y="105" fill="#FB923C" font-family="monospace" font-size="11">PUBLIC EDGE</text>
          <text x="52" y="132" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            Nginx Proxy
          </text>
          <text x="52" y="156" fill="#9CA3AF" font-family="monospace" font-size="11">TLS 1.3 · WAF</text>
          <text x="52" y="176" fill="#9CA3AF" font-family="monospace" font-size="11">Rate Limit</text>
          <line x1="186" y1="200" x2="232" y2="200" stroke="#F97316" stroke-width="2" />
          <rect x="232" y="75" width="185" height="250" rx="10" fill="#191B20" stroke="#F97316" />
          <text x="248" y="105" fill="#FB923C" font-family="monospace" font-size="11">PRIVATE SUBNET</text>
          <text x="248" y="132" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            App Containers
          </text>
          <text x="248" y="156" fill="#9CA3AF" font-family="monospace" font-size="11">Non-root UID</text>
          <text x="248" y="176" fill="#9CA3AF" font-family="monospace" font-size="11">Read-only FS</text>
          <text x="248" y="196" fill="#34D399" font-family="monospace" font-size="11">Terraform IaC</text>
          <line x1="417" y1="200" x2="462" y2="200" stroke="#F97316" stroke-width="2" />
          <rect x="462" y="75" width="142" height="250" rx="10" fill="#191B20" stroke="#383C47" />
          <text x="478" y="105" fill="#FB923C" font-family="monospace" font-size="11">DATA LAYER</text>
          <text x="478" y="132" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            PostgreSQL
          </text>
          <text x="478" y="156" fill="#9CA3AF" font-family="monospace" font-size="11">internal: true</text>
          <text x="478" y="176" fill="#9CA3AF" font-family="monospace" font-size="11">No public port</text>
        </svg>
      }
      @case ('appsec') {
        <svg viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#14161A" />
          <text x="28" y="36" fill="#6B7280" font-family="monospace" font-size="12">
            DEFENSE // FILE-UPLOAD-HARDENING (CWE-434)
          </text>
          <rect x="44" y="95" width="552" height="215" rx="12" fill="#191B20" stroke="#2A2D35" />
          <rect x="68" y="130" width="150" height="75" rx="8" fill="#121316" stroke="#383C47" />
          <text x="82" y="156" fill="#FB923C" font-family="monospace" font-size="11">1. Magic Bytes</text>
          <text x="82" y="178" fill="#F3F4F6" font-family="monospace" font-size="12">finfo_file()</text>
          <line x1="218" y1="167" x2="246" y2="167" stroke="#F97316" stroke-width="2" />
          <rect x="246" y="130" width="150" height="75" rx="8" fill="#121316" stroke="#F97316" />
          <text x="260" y="156" fill="#FB923C" font-family="monospace" font-size="11">2. Sanitize</text>
          <text x="260" y="178" fill="#F3F4F6" font-family="monospace" font-size="12">Re-encode + UUID</text>
          <line x1="396" y1="167" x2="424" y2="167" stroke="#F97316" stroke-width="2" />
          <rect x="424" y="130" width="148" height="75" rx="8" fill="#121316" stroke="#34D399" />
          <text x="438" y="156" fill="#34D399" font-family="monospace" font-size="11">3. Isolation</text>
          <text x="438" y="178" fill="#F3F4F6" font-family="monospace" font-size="12">No-exec Storage</text>
          <text x="68" y="252" fill="#9CA3AF" font-family="monospace" font-size="12">
            Result: RCE vector neutralized · PHP 8.4 strict_types=1
          </text>
        </svg>
      }
      @case ('almacenit') {
        <svg viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#14161A" />
          <text x="28" y="36" fill="#6B7280" font-family="monospace" font-size="12">
            ALMACENIT // INVENTARIO · ENVÍOS · DEVOLUCIONES (SCRUM 2024)
          </text>
          <rect x="44" y="128" width="144" height="118" rx="10" fill="#191B20" stroke="#383C47" />
          <text x="60" y="158" fill="#FB923C" font-family="monospace" font-size="11">01. FRONTEND</text>
          <text x="60" y="184" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            React + Vite
          </text>
          <text x="60" y="208" fill="#9CA3AF" font-family="monospace" font-size="11">PDF · Excel · UI</text>
          <line x1="188" y1="187" x2="236" y2="187" stroke="#F97316" stroke-width="2" />
          <polygon points="236,182 246,187 236,192" fill="#F97316" />
          <rect x="246" y="114" width="166" height="146" rx="10" fill="#191B20" stroke="#F97316" stroke-width="1.5" />
          <text x="262" y="144" fill="#FB923C" font-family="monospace" font-size="11">02. BACKEND API</text>
          <text x="262" y="170" fill="#F3F4F6" font-family="sans-serif" font-size="15" font-weight="700">
            Spring Boot 3
          </text>
          <text x="262" y="194" fill="#9CA3AF" font-family="monospace" font-size="11">Java 17 · JWT</text>
          <text x="262" y="218" fill="#34D399" font-family="monospace" font-size="11">● Mail + Twilio</text>
          <line x1="412" y1="187" x2="454" y2="187" stroke="#F97316" stroke-width="2" />
          <polygon points="454,182 464,187 454,192" fill="#F97316" />
          <rect x="464" y="106" width="134" height="44" rx="8" fill="#191B20" stroke="#383C47" />
          <text x="480" y="133" fill="#F3F4F6" font-family="monospace" font-size="12">MySQL · Stock</text>
          <rect x="464" y="165" width="134" height="44" rx="8" fill="#191B20" stroke="#383C47" />
          <text x="480" y="192" fill="#F3F4F6" font-family="monospace" font-size="12">Envíos · Fotos</text>
          <rect x="464" y="224" width="134" height="44" rx="8" fill="#191B20" stroke="#383C47" />
          <text x="480" y="251" fill="#F3F4F6" font-family="monospace" font-size="12">Devoluciones</text>
          <text x="44" y="324" fill="#9CA3AF" font-family="monospace" font-size="11">
            Tesina Analista Universitario de Sistemas (UTN) · Gestión Scrum / Agile
          </text>
        </svg>
      }
      @default {
        <svg viewBox="0 0 640 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="400" fill="#14161A" />
          <g stroke="#252830" stroke-width="1">
            <line x1="0" y1="80" x2="640" y2="80" />
            <line x1="0" y1="160" x2="640" y2="160" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="0" y1="320" x2="640" y2="320" />
            <line x1="160" y1="0" x2="160" y2="400" />
            <line x1="320" y1="0" x2="320" y2="400" />
            <line x1="480" y1="0" x2="480" y2="400" />
          </g>
          <text x="28" y="36" fill="#6B7280" font-family="monospace" font-size="12">
            ARCH // EDGE-VISION-PIPELINE (38 FPS)
          </text>
          <rect x="36" y="135" width="145" height="110" rx="10" fill="#191B20" stroke="#383C47" />
          <text x="52" y="165" fill="#FB923C" font-family="monospace" font-size="11">01. CAPTURE</text>
          <text x="52" y="190" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            Cámara CSI
          </text>
          <text x="52" y="212" fill="#9CA3AF" font-family="monospace" font-size="11">1080p · Raw Frame</text>
          <line x1="181" y1="190" x2="238" y2="190" stroke="#F97316" stroke-width="2" />
          <polygon points="238,185 248,190 238,195" fill="#F97316" />
          <rect x="248" y="120" width="165" height="140" rx="10" fill="#191B20" stroke="#F97316" stroke-width="1.5" />
          <text x="264" y="150" fill="#FB923C" font-family="monospace" font-size="11">02. NPU INFERENCE</text>
          <text x="264" y="176" fill="#F3F4F6" font-family="sans-serif" font-size="15" font-weight="700">
            RPi 5 + Hailo-8L
          </text>
          <text x="264" y="200" fill="#9CA3AF" font-family="monospace" font-size="11">YOLOv11 · 26 TOPS</text>
          <text x="264" y="222" fill="#34D399" font-family="monospace" font-size="11">● offline-resilient</text>
          <line x1="413" y1="190" x2="462" y2="190" stroke="#F97316" stroke-width="2" />
          <polygon points="462,185 472,190 462,195" fill="#F97316" />
          <rect x="472" y="135" width="132" height="110" rx="10" fill="#191B20" stroke="#383C47" />
          <text x="486" y="165" fill="#FB923C" font-family="monospace" font-size="11">03. TELEMETRY</text>
          <text x="486" y="190" fill="#F3F4F6" font-family="sans-serif" font-size="14" font-weight="600">
            Go Worker
          </text>
          <text x="486" y="212" fill="#9CA3AF" font-family="monospace" font-size="11">MQTT + SQLite</text>
        </svg>
      }
    }
  `,
})
export class DiagramSvgComponent {
  readonly type = input<DiagramType>('edge');
}
