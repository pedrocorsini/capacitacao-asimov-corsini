import { Component, computed, inject, signal } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../core/task';
import { TaskService } from '../core/task.service';
import { TaskCountPipe } from '../core/task-count.pipe';
import { TaskFormComponent } from '../shared/task-form.component';
import { StatusFilterComponent } from '../shared/status-filter.component';
import { TaskCardComponent } from '../shared/task-card.component';
import { PriorityFilterComponent } from '../shared/priority-filter.component';

@Component({ selector: 'app-task-list', standalone: true, imports: [TaskCountPipe, TaskFormComponent, StatusFilterComponent, PriorityFilterComponent, TaskCardComponent], template: `
  <section class="pb-16"><header class="border-b border-hairline py-14 md:py-20"><div class="grid gap-6 md:grid-cols-12 md:items-end"><div class="md:col-span-8"><p class="task-caption mb-5">01 — ORGANIZAÇÃO PESSOAL</p><h1 class="text-5xl font-semibold leading-[0.9] tracking-tighter sm:text-7xl">Menos ruído.<br><span class="font-serif font-normal italic text-accent">Mais feito.</span></h1></div>
    <p class="max-w-sm leading-relaxed text-muted md:col-span-4 md:justify-self-end">Uma lista simples para tirar as ideias da cabeça e colocar as tarefas em movimento.</p></div></header>
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-hairline py-6"><p class="task-caption">{{ service.count() | taskCount }} NO SEU FLUXO</p><div class="flex flex-wrap gap-4"><app-status-filter [status]="status()" (changed)="status.set($event)" /><app-priority-filter [priority]="priority()" (changed)="priority.set($event)" /></div></div>
    <app-task-form [task]="editingTask()" (saved)="saveTask($event)" (cancel)="editingTask.set(null)" />
    <div class="grid items-start gap-5 md:grid-cols-3">
      @for (column of columns; track column.status) {
        <section class="min-w-0 border-t-2 border-hairline pt-4" [style.border-top-color]="column.color">
          <header class="mb-4 flex items-center justify-between"><h2 class="font-mono text-xs uppercase tracking-wider text-ink">{{ column.status }}</h2><span class="font-mono text-xs text-muted">{{ columnTasks(column.status).length }}</span></header>
          <div class="grid gap-3">@for (task of columnTasks(column.status); track task.id) {
            <app-task-card [task]="task" (toggle)="service.toggle($event)" (remove)="service.remove($event)" (edit)="startEditing($event)" />
          } @empty { <p class="border border-dashed border-hairline p-5 text-center text-xs text-muted">Sem tarefas</p> }</div>
        </section>
      }
    </div>
  </section>
` })
export class TaskListComponent {
  readonly service = inject(TaskService);
  readonly editingTask = signal<Task | null>(null);
  readonly status = signal<TaskStatus | 'Todas'>('Todas');
  readonly priority = signal<TaskPriority | 'Todas'>('Todas');
  readonly columns: { status: TaskStatus; color: string }[] = [
    { status: 'Pendente', color: '#fbbf24' },
    { status: 'Em Andamento', color: '#38bdf8' },
    { status: 'Concluída', color: '#34d399' },
  ];
  readonly filtered = computed(() => this.service.tasks().filter(task =>
    (this.status() === 'Todas' || task.status === this.status()) &&
    (this.priority() === 'Todas' || task.priority === this.priority()),
  ));
  columnTasks(status: TaskStatus) { return this.filtered().filter(task => task.status === status); }

  startEditing(id: string): void { this.editingTask.set(this.service.find(id) ?? null); }

  saveTask(data: { id?: string; title: string; description: string; status: TaskStatus; priority: TaskPriority; dueDate?: string }): void {
    if (data.id) this.service.update(data.id, data.title, data.description, data.status, data.priority, data.dueDate);
    else this.service.add(data.title, data.description, data.status, data.priority, data.dueDate);
    this.editingTask.set(null);
  }
}
