import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
} from '@angular/core';
import { HeroComponent } from '../../components/hero/hero';
import { ProjectsSectionComponent } from '../../components/projects-section/projects-section';
import { WriteupsSectionComponent } from '../../components/writeups-section/writeups-section';
import { StackSectionComponent } from '../../components/stack-section/stack-section';
import { TimelineSectionComponent } from '../../components/timeline-section/timeline-section';
import { AchievementsSectionComponent } from '../../components/achievements-section/achievements-section';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    ProjectsSectionComponent,
    WriteupsSectionComponent,
    StackSectionComponent,
    TimelineSectionComponent,
    AchievementsSectionComponent,
  ],
  templateUrl: './home-page.html',
})
export class HomePageComponent {
  readonly state = inject(PortfolioStateService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.state.currentPath.set('~$');

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;

      const sections = document.querySelectorAll('section[data-route], footer[data-route]');
      const routeObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const route = entry.target.getAttribute('data-route');
              if (route) this.state.currentPath.set(route);
            }
          }
        },
        { rootMargin: '-30% 0px -55% 0px' },
      );

      sections.forEach((sec) => routeObserver.observe(sec));
      this.destroyRef.onDestroy(() => routeObserver.disconnect());

      this.setupScrollReveal();
    });
  }

  private setupScrollReveal(): void {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof window === 'undefined') return;

    const targets = document.querySelectorAll(
      '.project-card, .writeup-card, .stack-card, .timeline-item, .showcase-panel',
    );
    const viewportCutoff = window.innerHeight * 0.92;
    const pending: Element[] = [];

    targets.forEach((el) => {
      if (el.getBoundingClientRect().top > viewportCutoff) {
        el.classList.add('reveal-pending');
        pending.push(el);
      }
    });

    if (!pending.length) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );

    pending.forEach((el) => revealObserver.observe(el));
    this.destroyRef.onDestroy(() => revealObserver.disconnect());
  }
}
