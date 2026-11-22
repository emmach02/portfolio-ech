import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Writeup } from '../../data/portfolio.data';

@Component({
  selector: 'app-writeups-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './writeups-section.html',
})
export class WriteupsSectionComponent {
  readonly writeups = input.required<Writeup[]>();
  readonly openWriteup = output<string>();
}
