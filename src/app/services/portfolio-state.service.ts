import { DestroyRef, inject, Injectable, signal, computed } from '@angular/core';
import { PORTFOLIO_CONFIG } from '../data/portfolio.data';
import { GalleryRequest } from '../components/projects-section/projects-section';

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  private readonly destroyRef = inject(DestroyRef);

  readonly config = PORTFOLIO_CONFIG;
  readonly currentPath = signal<string>('~$');

  readonly activeProjectId = signal<string | null>(null);
  readonly activeImageIndex = signal<number>(0);
  readonly activeWriteupId = signal<string | null>(null);
  readonly activeMilestoneId = signal<string | null>(null);
  readonly activeAchievementId = signal<string | null>(null);
  readonly commandPaletteOpen = signal<boolean>(false);
  readonly petsUnlocked = signal<boolean>(false);

  readonly toastMessage = signal<string | null>(null);
  readonly copiedTarget = signal<'hero' | 'footer' | null>(null);

  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private copiedTimer: ReturnType<typeof setTimeout> | null = null;

  readonly activeProject = computed(() => {
    const id = this.activeProjectId();
    return id ? (this.config.projects.find((p) => p.id === id) ?? null) : null;
  });

  readonly activeWriteup = computed(() => {
    const id = this.activeWriteupId();
    return id ? (this.config.writeups.find((w) => w.id === id) ?? null) : null;
  });

  readonly activeMilestone = computed(() => {
    const id = this.activeMilestoneId();
    return id ? (this.config.timeline.find((t) => t.id === id) ?? null) : null;
  });

  readonly activeAchievement = computed(() => {
    const id = this.activeAchievementId();
    return id ? (this.config.achievements.find((a) => a.id === id) ?? null) : null;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.toastTimer) clearTimeout(this.toastTimer);
      if (this.copiedTimer) clearTimeout(this.copiedTimer);
    });
  }

  openGallery(request: GalleryRequest): void {
    const project = this.config.projects.find((p) => p.id === request.projectId);
    if (!project) return;
    this.activeProjectId.set(project.id);
    this.activeImageIndex.set(request.index);
  }

  closeLightbox(): void {
    this.activeProjectId.set(null);
  }

  navigateLightbox(step: number): void {
    const project = this.activeProject();
    if (!project) return;
    const total = project.images.length;
    this.activeImageIndex.update((idx) => (idx + step + total) % total);
  }

  openWriteupModal(writeupId: string): void {
    this.activeWriteupId.set(writeupId);
  }

  closeWriteupModal(): void {
    this.activeWriteupId.set(null);
  }

  openMilestoneModal(milestoneId: string): void {
    this.activeMilestoneId.set(milestoneId);
  }

  closeMilestoneModal(): void {
    this.activeMilestoneId.set(null);
  }

  openAchievementModal(achievementId: string): void {
    this.activeAchievementId.set(achievementId);
  }

  closeAchievementModal(): void {
    this.activeAchievementId.set(null);
  }

  openCommandPalette(): void {
    this.commandPaletteOpen.set(true);
  }

  closeCommandPalette(): void {
    this.commandPaletteOpen.set(false);
  }

  toggleCommandPalette(): void {
    this.commandPaletteOpen.update((open) => !open);
  }

  unlockPets(): void {
    this.petsUnlocked.set(true);
  }

  copyEmail(source: 'hero' | 'footer' | null = null): void {
    const email = this.config.profile.email;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => this.showToast(`copied [0] → ${email}`))
        .catch(() => this.fallbackCopy(email));
    } else {
      this.fallbackCopy(email);
    }

    if (source) {
      this.copiedTarget.set(source);
      if (this.copiedTimer) clearTimeout(this.copiedTimer);
      this.copiedTimer = setTimeout(() => this.copiedTarget.set(null), 1800);
    }
  }

  private fallbackCopy(email: string): void {
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      this.showToast(`copied [0] → ${email}`);
    } catch {
      this.showToast(email);
    } finally {
      document.body.removeChild(tempInput);
    }
  }

  private showToast(message: string): void {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2400);
  }
}
