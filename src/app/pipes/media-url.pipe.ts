import { inject, Pipe, PipeTransform } from '@angular/core';
import { MediaSessionService } from '../services/media-session.service';

@Pipe({
  name: 'mediaUrl',
  pure: false,
})
export class MediaUrlPipe implements PipeTransform {
  private readonly mediaSession = inject(MediaSessionService);

  transform(url: string | null | undefined): string {
    return this.mediaSession.resolve(url);
  }
}
