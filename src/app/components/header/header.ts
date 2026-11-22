import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfileConfig } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
})
export class HeaderComponent {
  readonly profile = input.required<ProfileConfig>();
  readonly currentPath = input<string>('~$');
  readonly openPalette = output<void>();
}
