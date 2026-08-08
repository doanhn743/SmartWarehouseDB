
import { Routes } from '@angular/router';

/* Public interfaces -----------------------------------------------------------------------------*/
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    children: [
      {
        path: '',
        loadComponent: () => import('./home/pages/dashboard/dashboard.page').then( m => m.DashboardPage)
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./home/pages/dashboard/dashboard.page').then( m => m.DashboardPage)
      },
      {
        path: 'sign',
        loadComponent: () => import('./home/pages/sign/sign.page').then( m => m.SignPage)
      }
    ]
  },
  {
    path: '',
    redirectTo: 'home/sign',
    pathMatch: 'full',      
  },

];
/* END OF FILE ************************************************************************************/
