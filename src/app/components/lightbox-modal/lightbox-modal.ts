import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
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
  readonly project = input.required<Project>();
  readonly imageIndex = input<number>(0);

  readonly closeModal = output<void>();
  readonly navigate = output<number>();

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
}
