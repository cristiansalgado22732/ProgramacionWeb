import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';
import { roleGuard } from './core/role-guard';

export const routes: Routes = [
      {
        path: 'tickets',
        canActivate: [authGuard],
        loadComponent: () => import('./pages/tickets/tickets').then((m) => m.Tickets),
    },
    {
        path: 'users',
        canActivate: [roleGuard('admin')],
        loadComponent: () => import('./pages/users/users').then((m) => m.Users),
    }
];
