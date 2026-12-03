import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { HeroComponent } from './components/hero/hero';
import { CommandPaletteModalComponent } from './components/command-palette-modal/command-palette-modal';
import { MoreProjectsPageComponent } from './pages/more-projects/more-projects-page';
import { AchievementsPageComponent } from './pages/achievements/achievements-page';
import { LightboxModalComponent } from './components/lightbox-modal/lightbox-modal';
import { ProjectsSectionComponent } from './components/projects-section/projects-section';
import { mediaUrl, PORTFOLIO_CONFIG } from './data/portfolio.data';
import { PortfolioStateService } from './services/portfolio-state.service';
import { MediaSessionService } from './services/media-session.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render portfolio owner name and sections on home route', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Emmanuel Chaile');
    expect(compiled.querySelectorAll('.project-card').length).toBe(4);
    expect(compiled.querySelectorAll('.writeup-card').length).toBe(5);
  });

  it('should open and close writeup modal and lightbox modal', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(App);
    const state = TestBed.inject(PortfolioStateService);
    fixture.detectChanges();

    state.openGallery({ projectId: 'smart-check', index: 0 });
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.lightbox-box')).toBeTruthy();

    state.closeLightbox();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.lightbox-box')).toBeNull();

    state.openWriteupModal('ctf-forensics-vdi-vulpasar');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.writeup-modal-box')).toBeTruthy();
  });

  it('should render hero avatar placeholder when avatarUrl is empty and image when set', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.componentRef.setInput('profile', {
      ...PORTFOLIO_CONFIG.profile,
      avatarUrl: '',
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hero-avatar-placeholder')).toBeTruthy();

    fixture.componentRef.setInput('profile', PORTFOLIO_CONFIG.profile);
    fixture.detectChanges();

    const img = compiled.querySelector('.hero-avatar-img') as HTMLImageElement | null;
    expect(img).toBeTruthy();
    expect(img?.getAttribute('src')).toBe('/media/profile_pic_2.webp');
  });

  it('should resolve mediaUrl for local assets, R2 base URLs, and absolute URLs', () => {
    expect(mediaUrl('/img/perfil.jpg', '')).toBe('img/perfil.jpg');
    expect(mediaUrl('/img/perfil.jpg', 'https://assets.example.com/')).toBe(
      'https://assets.example.com/img/perfil.jpg',
    );
    expect(mediaUrl('https://cdn.example.com/foto.png', 'https://assets.example.com')).toBe(
      'https://cdn.example.com/foto.png',
    );
    expect(mediaUrl('', 'https://assets.example.com')).toBe('');
  });

  it('should navigate from "ver más" link to /proyectos page and render url only when set', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    const moreLink = compiled.querySelector('.projects-more-btn') as HTMLAnchorElement | null;
    expect(moreLink?.textContent?.trim()).toBe('ver más');

    await router.navigateByUrl('/proyectos');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.more-projects-page')).toBeTruthy();

    const pageFixture = TestBed.createComponent(MoreProjectsPageComponent);
    const state = TestBed.inject(PortfolioStateService);
    const originalMoreProjects = state.config.moreProjects;
    try {
      state.config.moreProjects = [
        { id: 'local-only', title: 'Sistema local', description: 'Sin deploy.' },
        {
          id: 'deployed',
          title: 'Sistema desplegado',
          description: 'Con URL.',
          url: 'https://demo.emmanuelch.com.ar',
        },
      ];
      pageFixture.detectChanges();

      const links = pageFixture.nativeElement.querySelectorAll('.more-project-actions a');
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('href')).toBe('https://demo.emmanuelch.com.ar');
    } finally {
      state.config.moreProjects = originalMoreProjects;
    }
  });

  it('should render Smart-Check R2 images instead of SVG diagrams', () => {
    const smartCheck = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'smart-check');
    expect(smartCheck?.images.map((img) => img.src)).toEqual([
      '/media/smartcheck/smarteam.webp',
      '/media/smartcheck/demo_feria.webp',
      '/media/smartcheck/smartcheck-infra.webp',
    ]);
  });

  it('should hide easter egg command normally and reveal it on "ls -a"', async () => {
    const paletteFixture = TestBed.createComponent(CommandPaletteModalComponent);
    paletteFixture.componentRef.setInput('commands', [
      { id: 'proyectos', cmd: 'cd ~/proyectos', desc: 'Ir a Proyectos Destacados' },
      { id: 'mascotas', cmd: 'cd ~/.mascotas', desc: 'Mis Mascotas <3', hidden: true },
    ]);
    paletteFixture.detectChanges();

    const paletteEl = paletteFixture.nativeElement as HTMLElement;
    expect(paletteEl.textContent).toContain('cd ~/proyectos');
    expect(paletteEl.textContent).not.toContain('Mis Mascotas <3');

    paletteFixture.componentInstance.query.set('ls -a');
    paletteFixture.detectChanges();
    expect(paletteEl.textContent).toContain('cd ~/.mascotas');
    expect(paletteEl.textContent).toContain('Mis Mascotas <3');

    const router = TestBed.inject(Router);
    const appFixture = TestBed.createComponent(App);

    // Acceso directo por URL sin desbloquear desde el buscador -> redirige al home
    await router.navigateByUrl('/mascotas');
    appFixture.detectChanges();
    await appFixture.whenStable();
    expect(router.url).toBe('/');
    expect((appFixture.nativeElement as HTMLElement).querySelector('.pets-page')).toBeNull();

    // Desbloqueado ejecutando el comando oculto (ls -a -> cd ~/.mascotas)
    appFixture.componentInstance.executeQuickCommand({
      id: 'mascotas',
      cmd: 'cd ~/.mascotas',
      desc: 'Mis Mascotas <3',
      hidden: true,
    });
    appFixture.detectChanges();
    await appFixture.whenStable();
    expect(router.url).toBe('/mascotas');
    expect((appFixture.nativeElement as HTMLElement).querySelector('.pets-page')).toBeTruthy();
  });

  it('should render 3 featured achievements on home and filter achievements on /logros', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const appFixture = TestBed.createComponent(App);
    appFixture.detectChanges();
    await appFixture.whenStable();

    const homeEl = appFixture.nativeElement as HTMLElement;
    expect(homeEl.querySelectorAll('.showcase-card').length).toBe(3);
    const moreLogrosLink = homeEl.querySelector('.achievements-more-btn') as HTMLAnchorElement | null;
    expect(moreLogrosLink?.textContent?.trim()).toBe('ver más');

    await router.navigateByUrl('/logros');
    appFixture.detectChanges();
    await appFixture.whenStable();
    expect(homeEl.querySelector('.achievements-page')).toBeTruthy();

    const pageFixture = TestBed.createComponent(AchievementsPageComponent);
    pageFixture.detectChanges();
    const initialCount = pageFixture.nativeElement.querySelectorAll('.achievement-row').length;
    expect(initialCount).toBe(PORTFOLIO_CONFIG.achievements.length);

    pageFixture.componentInstance.query.set('HackLab');
    pageFixture.detectChanges();
    const filteredRows = pageFixture.nativeElement.querySelectorAll('.achievement-row');
    expect(filteredRows.length).toBe(1);
    expect(filteredRows[0].textContent).toContain('Pentesting & Labs Web');
  });

  it('should open and close timeline milestone modal on click', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const appFixture = TestBed.createComponent(App);
    appFixture.detectChanges();
    await appFixture.whenStable();

    const homeEl = appFixture.nativeElement as HTMLElement;
    const firstMilestoneBtn = homeEl.querySelector('.timeline-card-btn') as HTMLButtonElement | null;
    expect(firstMilestoneBtn).toBeTruthy();

    firstMilestoneBtn?.click();
    appFixture.detectChanges();

    const modal = homeEl.querySelector('.timeline-modal-box');
    expect(modal).toBeTruthy();
    expect(modal?.textContent).toContain(PORTFOLIO_CONFIG.timeline[0].role);

    const closeBtn = modal?.querySelector('.nav-pill-btn') as HTMLButtonElement | null;
    closeBtn?.click();
    appFixture.detectChanges();
    expect(homeEl.querySelector('.timeline-modal-box')).toBeNull();
  });

  it('should open and close achievement modal when clicking a badge in showcase', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');

    const appFixture = TestBed.createComponent(App);
    appFixture.detectChanges();
    await appFixture.whenStable();

    const homeEl = appFixture.nativeElement as HTMLElement;
    const firstBadgeBtn = homeEl.querySelector('.showcase-card-btn') as HTMLButtonElement | null;
    expect(firstBadgeBtn).toBeTruthy();

    firstBadgeBtn?.click();
    appFixture.detectChanges();

    const modal = homeEl.querySelector('.achievement-modal-box');
    expect(modal).toBeTruthy();
    expect(modal?.textContent).toContain(PORTFOLIO_CONFIG.achievements[0].title);

    const closeBtn = modal?.querySelector('.nav-pill-btn') as HTMLButtonElement | null;
    closeBtn?.click();
    appFixture.detectChanges();
    expect(homeEl.querySelector('.achievement-modal-box')).toBeNull();
  });

  it('should render crimson CV download button in hero pointing to R2 PDF', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_CONFIG.profile);
    fixture.detectChanges();

    const cvBtn = fixture.nativeElement.querySelector('.btn-crimson') as HTMLAnchorElement | null;
    expect(cvBtn).toBeTruthy();
    expect(cvBtn?.getAttribute('href')).toBe('/media/CV_2026_Chaile_v1.pdf');
    expect(cvBtn?.textContent).toContain('Descargar CV');
  });

  it('should append session token only to /media/ URLs in HeroComponent', () => {
    const mediaSession = TestBed.inject(MediaSessionService);
    mediaSession.token.set('abc.123');

    const fixture = TestBed.createComponent(HeroComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_CONFIG.profile);
    fixture.detectChanges();

    const cvBtn = fixture.nativeElement.querySelector('.btn-crimson') as HTMLAnchorElement | null;
    const avatar = fixture.nativeElement.querySelector('.hero-avatar-img') as HTMLImageElement | null;
    expect(cvBtn?.getAttribute('href')).toBe('/media/CV_2026_Chaile_v1.pdf?t=abc.123');
    expect(avatar?.getAttribute('src')).toBe('/media/profile_pic_2.webp?t=abc.123');
    expect(mediaSession.resolve('https://github.com/emmach')).toBe('https://github.com/emmach');
  });

  it('should navigate lightbox via side arrow buttons and horizontal touch swipe', () => {
    const smartCheck = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'smart-check')!;
    const fixture = TestBed.createComponent(LightboxModalComponent);
    fixture.componentRef.setInput('project', smartCheck);
    fixture.componentRef.setInput('imageIndex', 0);
    fixture.detectChanges();

    const emitted: number[] = [];
    fixture.componentInstance.navigate.subscribe((delta) => emitted.push(delta));

    const prevBtn = fixture.nativeElement.querySelector(
      '.lightbox-stage-arrow--prev',
    ) as HTMLButtonElement | null;
    const nextBtn = fixture.nativeElement.querySelector(
      '.lightbox-stage-arrow--next',
    ) as HTMLButtonElement | null;
    expect(prevBtn).toBeTruthy();
    expect(nextBtn).toBeTruthy();

    nextBtn?.click();
    prevBtn?.click();

    // Swipe izquierda -> siguiente (+1)
    fixture.componentInstance.onTouchStart({
      changedTouches: [{ clientX: 200, clientY: 100 }],
    } as unknown as TouchEvent);
    fixture.componentInstance.onTouchEnd({
      changedTouches: [{ clientX: 120, clientY: 108 }],
    } as unknown as TouchEvent);

    // Swipe derecha -> anterior (-1)
    fixture.componentInstance.onTouchStart({
      changedTouches: [{ clientX: 100, clientY: 100 }],
    } as unknown as TouchEvent);
    fixture.componentInstance.onTouchEnd({
      changedTouches: [{ clientX: 190, clientY: 104 }],
    } as unknown as TouchEvent);

    // Swipe vertical -> ignorado
    fixture.componentInstance.onTouchStart({
      changedTouches: [{ clientX: 100, clientY: 100 }],
    } as unknown as TouchEvent);
    fixture.componentInstance.onTouchEnd({
      changedTouches: [{ clientX: 110, clientY: 220 }],
    } as unknown as TouchEvent);

    expect(emitted).toEqual([1, -1, 1, -1]);
    expect(fixture.nativeElement.querySelector('.lightbox-nav')).toBeNull();
  });

  it('should cycle project thumbnail images via side arrows and horizontal touch swipe', () => {
    const smartCheck = PORTFOLIO_CONFIG.projects.find((p) => p.id === 'smart-check')!;
    const fixture = TestBed.createComponent(ProjectsSectionComponent);
    fixture.componentRef.setInput('projects', [smartCheck]);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.expand-pill')?.textContent).toContain('expand [1/3]');

    const nextArrow = el.querySelector('.project-thumb-arrow--next') as HTMLButtonElement | null;
    expect(nextArrow).toBeTruthy();
    nextArrow?.click();
    fixture.detectChanges();
    expect(el.querySelector('.expand-pill')?.textContent).toContain('expand [2/3]');

    // Swipe izquierda en la miniatura -> pasa a la 3ra foto
    fixture.componentInstance.onThumbTouchStart(smartCheck, {
      changedTouches: [{ clientX: 220, clientY: 80 }],
    } as unknown as TouchEvent);
    fixture.componentInstance.onThumbTouchEnd(smartCheck, {
      changedTouches: [{ clientX: 120, clientY: 85 }],
    } as unknown as TouchEvent);
    fixture.detectChanges();
    expect(el.querySelector('.expand-pill')?.textContent).toContain('expand [3/3]');
  });
});
