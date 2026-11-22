import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AchievementBadge } from '../../data/portfolio.data';

@Component({
  selector: 'app-achievements-section',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './achievements-section.html',
})
export class AchievementsSectionComponent {
  readonly badges = input.required<AchievementBadge[]>();
  readonly selectBadge = output<string>();

  readonly featuredBadges = computed(() => {
    const all = this.badges();
    const highlighted = all.filter((b) => b.featured);
    return (highlighted.length > 0 ? highlighted : all).slice(0, 3);
  });

  readonly rareCount = computed(
    () => this.badges().filter((b) => Boolean(b.rarity)).length,
  );
}
