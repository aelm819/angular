import { Routes } from '@angular/router';
import { Auth } from './pages/auth/auth';

export const routes: Routes = [
  { path: '', component: Auth },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard').then((module) => module.Dashboard),
  },
  { path: '**', redirectTo: '' },
];
