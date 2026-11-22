import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ProfileConfig } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
})
export class FooterComponent {
  readonly profile = input.required<ProfileConfig>();
  readonly copied = input<boolean>(false);
  readonly copyEmail = output<void>();
}
