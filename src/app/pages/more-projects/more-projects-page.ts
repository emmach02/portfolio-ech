import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-more-projects-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './more-projects-page.html',
})
export class MoreProjectsPageComponent {
  readonly state = inject(PortfolioStateService);

  constructor() {
    this.state.currentPath.set('~/proyectos/archivo');
  }
}
