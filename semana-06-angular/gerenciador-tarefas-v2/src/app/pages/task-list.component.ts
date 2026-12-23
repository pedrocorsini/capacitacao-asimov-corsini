import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Task, TaskInput, TaskPriority, TaskStatus } from '../core/task';
import { TaskService } from '../core/task.service';
import { TaskCountPipe } from '../core/task-count.pipe';
import { TaskFormComponent } from '../shared/task-form.component';
import { StatusFilterComponent } from '../shared/status-filter.component';
import { TaskCardComponent } from '../shared/task-card.component';
import { PriorityFilterComponent } from '../shared/priority-filter.component';
import { TaskStatsComponent } from '../shared/task-stats.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    TaskCountPipe,
    TaskFormComponent,
    StatusFilterComponent,
    PriorityFilterComponent,
    TaskCardComponent,
    TaskStatsComponent,
  ],
  template: `
    <section class="pb-16">
      <header class="border-b border-hairline py-14 md:py-20">
        <div class="grid gap-6 md:grid-cols-12 md:items-end">
          <div class="md:col-span-8">
            <p class="task-caption mb-5">01 - ORGANIZAÇÃO PESSOAL</p>
            <h1 class="text-5xl font-semibold leading-[0.9] tracking-tighter sm:text-7xl">
              Menos bagunça.<br /><span class="font-serif font-normal italic text-accent"
                >Mais organização.</span
              >
            </h1>
          </div>
          <p class="max-w-sm leading-relaxed text-muted md:col-span-4 md:justify-self-end">
            Um simples gerenciador de tarefas para organizar seu dia a dia.
          </p>
        </div>
      </header>
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-hairline py-6">
        <p class="task-caption">{{ service.count() | taskCount }} NA SUA LISTA</p>
        <div class="flex flex-wrap gap-4">
          <app-status-filter
            [status]="status()"
            (changed)="status.set($event)"
          /><app-priority-filter [priority]="priority()" (changed)="priority.set($event)" />
        </div>
      </div>
      @if (service.error()) {
        <p
          role="alert"
          class="my-5 border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-300"
        >
          {{ service.error() }}
          <button (click)="load()" class="ml-2 underline">Tentar novamente</button>
        </p>
      }
      @if (service.loading() && !service.tasks().length) {
        <p class="py-10 text-sm text-muted">Carregando tarefas…</p>
      }
      <app-task-stats [tasks]="service.tasks()" />
      <app-task-form [task]="editingTask()" (saved)="saveTask($event)" (cancel)="cancelEditing()" />
      <div class="grid items-start gap-5 md:grid-cols-3">
        @for (column of columns; track column.status) {
          <section
            class="min-w-0 border-t-2 border-hairline pt-4"
            [style.border-top-color]="column.color"
          >
            <header class="mb-4 flex items-center justify-between">
              <h2 class="font-mono text-xs uppercase tracking-wider text-ink">
                {{ column.status }}
              </h2>
              <span class="font-mono text-xs text-muted">{{
                columnTasks(column.status).length
              }}</span>
            </header>
            <div class="grid gap-3">
              @for (task of columnTasks(column.status); track task.id) {
                <app-task-card
                  [task]="task"
                  (toggle)="toggle($event)"
                  (remove)="remove($event)"
                  (edit)="startEditing($event)"
                />
              } @empty {
                <p class="border border-dashed border-hairline p-5 text-center text-xs text-muted">
                  Sem tarefas
                </p>
              }
            </div>
          </section>
        }
      </div>
    </section>
  `,
})
export class TaskListComponent {
  readonly service = inject(TaskService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  readonly editingTask = signal<Task | null>(null);
  readonly status = signal<TaskStatus | 'Todas'>('Todas');
  readonly priority = signal<TaskPriority | 'Todas'>('Todas');
  readonly columns: { status: TaskStatus; color: string }[] = [
    { status: 'Pendente', color: '#fbbf24' },
    { status: 'Em Andamento', color: '#38bdf8' },
    { status: 'Concluída', color: '#34d399' },
  ];
  readonly filtered = computed(() =>
    this.service
      .tasks()
      .filter(
        (task) =>
          (this.status() === 'Todas' || task.status === this.status()) &&
          (this.priority() === 'Todas' || task.priority === this.priority()),
      ),
  );

  constructor() {
    this.load();
  }

  load(): void {
    this.service
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const taskId = Number(this.route.snapshot.queryParamMap.get('editar'));
          if (taskId) this.startEditing(taskId);
        },
        error: () => undefined,
      });
  }

  columnTasks(status: TaskStatus): Task[] {
    return this.filtered().filter((task) => task.status === status);
  }

  startEditing(id: number): void {
    this.editingTask.set(this.service.find(id) ?? null);
  }

  saveTask(input: TaskInput): void {
    const task = this.editingTask();
    const request = task ? this.service.update(task.id, input) : this.service.create(input);
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.editingTask.set(null);
        this.clearEditQuery();
      },
      error: () => undefined,
    });
  }

  cancelEditing(): void {
    this.editingTask.set(null);
    this.clearEditQuery();
  }

  private clearEditQuery(): void {
    if (this.route.snapshot.queryParamMap.has('editar')) {
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { editar: null },
        queryParamsHandling: 'merge',
        replaceUrl: true,
      });
    }
  }

  toggle(id: number): void {
    this.service
      .toggle(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ error: () => undefined });
  }

  remove(id: number): void {
    if (confirm('Remover esta tarefa?'))
      this.service
        .remove(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({ error: () => undefined });
  }
}
