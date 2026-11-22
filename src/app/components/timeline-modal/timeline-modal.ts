import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TimelineItem } from '../../data/portfolio.data';

@Component({
  selector: 'app-timeline-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './timeline-modal.html',
})
export class TimelineModalComponent {
  readonly milestone = input.required<TimelineItem>();
  readonly closeModal = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}
