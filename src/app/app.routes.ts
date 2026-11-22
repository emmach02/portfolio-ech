import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page';
import { MoreProjectsPageComponent } from './pages/more-projects/more-projects-page';
import { AchievementsPageComponent } from './pages/achievements/achievements-page';
import { PetsPageComponent } from './pages/pets/pets-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Emmanuel Chaile — Software Engineer · Infraestructura Cloud & AppSec',
  },
  {
    path: 'proyectos',
    component: MoreProjectsPageComponent,
    title: 'Otros proyectos & sistemas — Emmanuel Chaile',
  },
  {
    path: 'logros',
    component: AchievementsPageComponent,
    title: 'Logros Desbloqueados — Emmanuel Chaile',
  },
  {
    path: 'mascotas',
    component: PetsPageComponent,
    title: 'Mis Mascotas <3 — Emmanuel Chaile',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
