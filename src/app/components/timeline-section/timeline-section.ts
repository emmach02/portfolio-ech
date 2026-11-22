import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { TimelineItem } from '../../data/portfolio.data';

@Component({
  selector: 'app-timeline-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './timeline-section.html',
})
export class TimelineSectionComponent {
  readonly items = input.required<TimelineItem[]>();
  readonly selectMilestone = output<string>();
}
