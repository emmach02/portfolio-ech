import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../data/portfolio.data';
import { DiagramSvgComponent } from '../diagram-svg/diagram-svg';
import { MediaUrlPipe } from '../../pipes/media-url.pipe';

export interface GalleryRequest {
  projectId: string;
  index: number;
}

@Component({
  selector: 'app-projects-section',
  imports: [RouterLink, DiagramSvgComponent, MediaUrlPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projects-section.html',
})
export class ProjectsSectionComponent {
  readonly projects = input.required<Project[]>();
  readonly showMoreButton = input<boolean>(false);
  readonly openGallery = output<GalleryRequest>();
}
