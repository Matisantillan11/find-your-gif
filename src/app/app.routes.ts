import { Routes } from '@angular/router';
import { ROUTES } from './core/constants/routes';
import { HomePage } from './gifs/pages/home/home';
import { GifDetails } from './gifs/pages/gif-details/gif-details';

export const routes: Routes = [
  {
    path: ROUTES.HOME,
    component: HomePage,
  },
  {
    path: ROUTES.GIF_DETAILS,
    component: GifDetails,
  },
  {
    path: '**',
    redirectTo: ROUTES.HOME,
  },
];
