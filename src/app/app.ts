import { ChangeDetectionStrategy, Component, HostListener, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { FooterComponent } from './components/footer/footer';
import { LightboxModalComponent } from './components/lightbox-modal/lightbox-modal';
import { WriteupModalComponent } from './components/writeup-modal/writeup-modal';
import { TimelineModalComponent } from './components/timeline-modal/timeline-modal';
import { AchievementModalComponent } from './components/achievement-modal/achievement-modal';
import {
  CommandPaletteModalComponent,
  QuickCommand,
} from './components/command-palette-modal/command-palette-modal';
import { PortfolioStateService } from './services/portfolio-state.service';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    LightboxModalComponent,
    WriteupModalComponent,
    TimelineModalComponent,
    AchievementModalComponent,
    CommandPaletteModalComponent,
  ],
  templateUrl: './app.html',
})
export class App {
  readonly state = inject(PortfolioStateService);
  private readonly router = inject(Router);

  readonly quickCommands: QuickCommand[] = [
    { id: 'proyectos', cmd: 'cd ~/proyectos', desc: 'Ir a Proyectos Destacados' },
    {
      id: 'archivo-proyectos',
      cmd: 'ls ~/proyectos/archivo',
      desc: 'Abrir página de Otros Proyectos',
    },
    { id: 'writeups', cmd: 'cat /var/log/writeups', desc: 'Ver Seguridad & CTF Write-ups' },
    { id: 'stack', cmd: 'less /etc/stack', desc: 'Consultar Stack Tecnológico' },
    { id: 'historial', cmd: 'man historial', desc: 'Ver Trayectoria & Formación' },
    { id: 'logros', cmd: 'ls ~/logros', desc: 'Ver Insignias & Logros desbloqueados' },
    { id: 'email', cmd: 'echo $EMAIL | xclip', desc: 'Copiar dirección de correo' },
    {
      id: 'smart-check',
      cmd: 'open --gallery smart-check',
      desc: 'Ampliar arquitectura de Smart-Check',
    },
    {
      id: 'mascotas',
      cmd: 'cd ~/.mascotas',
      desc: 'Mis Mascotas <3',
      hidden: true,
    },
  ];

  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    const lightboxOpen = this.state.activeProject() !== null;
    const writeupOpen = this.state.activeWriteup() !== null;
    const milestoneOpen = this.state.activeMilestone() !== null;
    const achievementOpen = this.state.activeAchievement() !== null;
    const commandOpen = this.state.commandPaletteOpen();
    const activeTag = (document.activeElement?.tagName ?? '').toUpperCase();
    const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.state.toggleCommandPalette();
      return;
    }

    if (
      event.key === '/' &&
      !isTyping &&
      !lightboxOpen &&
      !writeupOpen &&
      !milestoneOpen &&
      !achievementOpen
    ) {
      event.preventDefault();
      this.state.openCommandPalette();
      return;
    }

    if (event.key === 'Escape') {
      if (commandOpen) this.state.closeCommandPalette();
      if (lightboxOpen) this.state.closeLightbox();
      if (writeupOpen) this.state.closeWriteupModal();
      if (milestoneOpen) this.state.closeMilestoneModal();
      if (achievementOpen) this.state.closeAchievementModal();
    } else if (lightboxOpen && event.key === 'ArrowRight') {
      this.state.navigateLightbox(1);
    } else if (lightboxOpen && event.key === 'ArrowLeft') {
      this.state.navigateLightbox(-1);
    }
  }

  executeQuickCommand(command: QuickCommand): void {
    this.state.closeCommandPalette();

    switch (command.id) {
      case 'proyectos':
        void this.router.navigate(['/'], { fragment: 'proyectos' });
        break;
      case 'archivo-proyectos':
        void this.router.navigate(['/proyectos']);
        break;
      case 'writeups':
        void this.router.navigate(['/'], { fragment: 'seguridad' });
        break;
      case 'stack':
        void this.router.navigate(['/'], { fragment: 'stack' });
        break;
      case 'historial':
        void this.router.navigate(['/'], { fragment: 'trayectoria' });
        break;
      case 'logros':
        void this.router.navigate(['/logros']);
        break;
      case 'email':
        this.state.copyEmail();
        break;
      case 'smart-check':
        this.state.openGallery({ projectId: 'smart-check', index: 0 });
        break;
      case 'mascotas':
        this.state.unlockPets();
        void this.router.navigate(['/mascotas']);
        break;
    }
  }
}
