import { Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/keynotes',
    pathMatch: 'full'
  },
  {
    path: 'keynotes',
    loadComponent: () => import('./keynotes/keynotes.component').then(m => m.KeynotesComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'conferences',
    loadComponent: () => import('./conferences/conferences.component').then(m => m.ConferencesComponent),
    canActivate: [AuthGuard]
  }
];
