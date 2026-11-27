import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfileConfig } from '../../data/portfolio.data';
import { MediaUrlPipe } from '../../pipes/media-url.pipe';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, MediaUrlPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
})
export class HeroComponent {
  readonly profile = input.required<ProfileConfig>();
  readonly copied = input<boolean>(false);
  readonly copyEmail = output<void>();

  readonly commandText = computed(() => `echo "${this.profile().email}" | xclip`);
}
