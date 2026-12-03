import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Project } from '../../data/portfolio.data';
import { DiagramSvgComponent } from '../diagram-svg/diagram-svg';
import { MediaUrlPipe } from '../../pipes/media-url.pipe';

@Component({
  selector: 'app-lightbox-modal',
  imports: [DiagramSvgComponent, MediaUrlPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lightbox-modal.html',
})
export class LightboxModalComponent {
  private static readonly SWIPE_THRESHOLD_PX = 45;
  private static readonly TOUCH_CONTROLS_MS = 2200;

  private readonly destroyRef = inject(DestroyRef);

  readonly project = input.required<Project>();
  readonly imageIndex = input<number>(0);

  readonly closeModal = output<void>();
  readonly navigate = output<number>();

  readonly controlsVisible = signal(false);

  private touchStartX: number | null = null;
  private touchStartY: number | null = null;
  private hideControlsTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.hideControlsTimer) {
        clearTimeout(this.hideControlsTimer);
      }
    });
  }

  readonly totalImages = computed(() => this.project().images.length);
  readonly currentImage = computed(() => {
    const images = this.project().images;
    const safeIdx = ((this.imageIndex() % images.length) + images.length) % images.length;
    return images[safeIdx];
  });
  readonly counterLabel = computed(
    () => `imagen [${this.imageIndex() + 1} / ${this.totalImages()}]`,
  );

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }

  onTouchStart(event: TouchEvent): void {
    if (this.totalImages() <= 1 || event.changedTouches.length === 0) return;
    this.flashTouchControls();
    const touch = event.changedTouches[0];
    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    if (
      this.totalImages() <= 1 ||
      this.touchStartX === null ||
      this.touchStartY === null ||
      event.changedTouches.length === 0
    ) {
      this.touchStartX = null;
      this.touchStartY = null;
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - this.touchStartX;
    const deltaY = touch.clientY - this.touchStartY;
    this.touchStartX = null;
    this.touchStartY = null;

    if (
      Math.abs(deltaX) >= LightboxModalComponent.SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      this.navigate.emit(deltaX < 0 ? 1 : -1);
    }
  }

  private flashTouchControls(): void {
    this.controlsVisible.set(true);
    if (this.hideControlsTimer) {
      clearTimeout(this.hideControlsTimer);
    }
    this.hideControlsTimer = setTimeout(() => {
      this.controlsVisible.set(false);
      this.hideControlsTimer = null;
    }, LightboxModalComponent.TOUCH_CONTROLS_MS);
  }
}
