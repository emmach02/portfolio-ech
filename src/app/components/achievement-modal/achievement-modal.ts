import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { AchievementBadge } from '../../data/portfolio.data';

@Component({
  selector: 'app-achievement-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './achievement-modal.html',
})
export class AchievementModalComponent {
  readonly badge = input.required<AchievementBadge>();
  readonly closeModal = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}
