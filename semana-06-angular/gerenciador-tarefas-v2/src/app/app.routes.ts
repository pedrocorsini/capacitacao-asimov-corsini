import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'tarefas',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/task-list.component').then((module) => module.TaskListComponent),
  },
  {
    path: 'tarefas/:id',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/task-detail.component').then((module) => module.TaskDetailComponent),
  },
  {
    path: 'prazos',
    canMatch: [authGuard],
    loadComponent: () =>
      import('./pages/due-dates.component').then((module) => module.DueDatesComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login.component').then((module) => module.LoginComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'tarefas' },
  { path: '**', redirectTo: 'tarefas' },
];
