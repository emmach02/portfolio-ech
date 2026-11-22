import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-pets-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pets-page.html',
})
export class PetsPageComponent {
  readonly state = inject(PortfolioStateService);

  constructor() {
    this.state.currentPath.set('~/.mascotas');
  }
}
