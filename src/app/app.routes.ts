import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./presentation/pages/fusion/fusion.component').then(
        m => m.FusionComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
