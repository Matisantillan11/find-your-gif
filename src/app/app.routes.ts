import { Routes } from '@angular/router';
import { ROUTES } from './core/constants/routes';
import { HomePage } from './pages/home/home';

export const routes: Routes = [
  {
    path: ROUTES.HOME,
    component: HomePage,
  },
  {
    path: '**',
    redirectTo: ROUTES.HOME,
  },
];
