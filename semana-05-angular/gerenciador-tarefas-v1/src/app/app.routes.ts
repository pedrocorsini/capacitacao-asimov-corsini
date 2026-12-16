import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'tarefas', loadComponent: () => import('./pages/task-list.component').then(m => m.TaskListComponent) },
  { path: 'tarefas/:id', loadComponent: () => import('./pages/task-detail.component').then(m => m.TaskDetailComponent) },
  { path: '', pathMatch: 'full', redirectTo: 'tarefas' },
  { path: '**', redirectTo: 'tarefas' },
];
