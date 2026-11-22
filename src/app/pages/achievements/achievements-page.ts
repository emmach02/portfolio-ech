import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-achievements-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './achievements-page.html',
})
export class AchievementsPageComponent {
  readonly state = inject(PortfolioStateService);
  readonly query = signal('');

  readonly filteredAchievements = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.state.config.achievements;
    if (!q) return list;

    return list.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        (item.rarity?.toLowerCase().includes(q) ?? false),
    );
  });

  constructor() {
    this.state.currentPath.set('~/logros');
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.query.set(target.value);
  }
}
