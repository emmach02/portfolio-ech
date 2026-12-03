import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../data/portfolio.data';
import { DiagramSvgComponent } from '../diagram-svg/diagram-svg';
import { MediaUrlPipe } from '../../pipes/media-url.pipe';

export interface GalleryRequest {
  projectId: string;
  index: number;
}

@Component({
  selector: 'app-projects-section',
  imports: [RouterLink, DiagramSvgComponent, MediaUrlPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects-section.html',
})
export class ProjectsSectionComponent {
  private static readonly SWIPE_THRESHOLD_PX = 45;
  private static readonly TOUCH_CONTROLS_MS = 2200;

  private readonly destroyRef = inject(DestroyRef);

  readonly projects = input.required<Project[]>();
  readonly showMoreButton = input<boolean>(false);
  readonly openGallery = output<GalleryRequest>();

  readonly activeIndexes = signal<Record<string, number>>({});
  readonly touchControlsProjectId = signal<string | null>(null);

  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private touchProjectId: string | null = null;
  private suppressNextClick = false;
  private hideControlsTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.hideControlsTimer) {
        clearTimeout(this.hideControlsTimer);
      }
    });
  }

  getActiveIndex(project: Project): number {
    const total = project.images.length;
    if (total === 0) return 0;
    const raw = this.activeIndexes()[project.id] ?? 0;
    return ((raw % total) + total) % total;
  }

  stepImage(project: Project, delta: number, event?: Event): void {
    event?.stopPropagation();
    const total = project.images.length;
    if (total <= 1) return;
    const next = (this.getActiveIndex(project) + delta + total) % total;
    this.activeIndexes.update((map) => ({ ...map, [project.id]: next }));
  }

  onThumbClick(project: Project): void {
    if (this.suppressNextClick) {
      this.suppressNextClick = false;
      return;
    }
    this.openGallery.emit({
      projectId: project.id,
      index: this.getActiveIndex(project),
    });
  }

  onThumbTouchStart(project: Project, event: TouchEvent): void {
    if (project.images.length <= 1 || event.changedTouches.length === 0) return;
    this.flashTouchControls(project.id);
    const touch = event.changedTouches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
    this.touchProjectId = project.id;
  }

  onThumbTouchEnd(project: Project, event: TouchEvent): void {
    if (
      project.images.length <= 1 ||
      this.touchProjectId !== project.id ||
      this.touchStartX === null ||
      this.touchStartY === null ||
      event.changedTouches.length === 0
    ) {
      this.resetTouch();
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - this.touchStartX;
    const deltaY = touch.clientY - this.touchStartY;
    this.resetTouch();

    if (
      Math.abs(deltaX) >= ProjectsSectionComponent.SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      this.suppressNextClick = true;
      this.stepImage(project, deltaX < 0 ? 1 : -1);
    }
  }

  private resetTouch(): void {
    this.touchStartX = null;
    this.touchStartY = null;
    this.touchProjectId = null;
  }

  private flashTouchControls(projectId: string): void {
    this.touchControlsProjectId.set(projectId);
    if (this.hideControlsTimer) {
      clearTimeout(this.hideControlsTimer);
    }
    this.hideControlsTimer = setTimeout(() => {
      this.touchControlsProjectId.set(null);
      this.hideControlsTimer = null;
    }, ProjectsSectionComponent.TOUCH_CONTROLS_MS);
  }
}
