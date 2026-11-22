import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StackGroup } from '../../data/portfolio.data';

@Component({
  selector: 'app-stack-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stack-section.html',
})
export class StackSectionComponent {
  readonly groups = input.required<StackGroup[]>();
}
