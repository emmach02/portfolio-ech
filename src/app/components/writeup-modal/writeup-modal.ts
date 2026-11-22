import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Writeup } from '../../data/portfolio.data';

@Component({
  selector: 'app-writeup-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './writeup-modal.html',
})
export class WriteupModalComponent {
  readonly writeup = input.required<Writeup>();
  readonly closeModal = output<void>();

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }
}
