import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioStateService } from '../../services/portfolio-state.service';
import { MediaUrlPipe } from '../../pipes/media-url.pipe';

@Component({
  selector: 'app-pets-page',
  imports: [RouterLink, MediaUrlPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pets-page.html',
})
export class PetsPageComponent {
  readonly state = inject(PortfolioStateService);

  constructor() {
    this.state.currentPath.set('~/.mascotas');
  }
}
