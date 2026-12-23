import { Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Task } from '../core/task';
import { TaskService } from '../core/task.service';
import { TaskCardComponent } from '../shared/task-card.component';

interface DueDateGroup {
  title: string;
  tasks: Task[];
}

@Component({
  selector: 'app-due-dates',
  standalone: true,
  imports: [TaskCardComponent],
  template: `
    <section class="pb-16">
      <header class="border-b border-hairline py-14 md:py-20">
        <p class="task-caption mb-5">02 - ACOMPANHAMENTO</p>
        <h1 class="text-5xl font-semibold tracking-tighter sm:text-7xl">
          Visão de <span class="font-serif font-normal italic text-accent">prazos.</span>
        </h1>
        <p class="mt-5 max-w-lg leading-relaxed text-muted">
          Tarefas abertas agrupadas pela data de vencimento.
        </p>
      </header>

      @if (service.error()) {
        <p
          role="alert"
          class="my-5 border border-rose-400/30 bg-rose-400/10 p-4 text-sm text-rose-300"
        >
          {{ service.error() }}
        </p>
      }
      @if (service.loading() && !service.tasks().length) {
        <p class="py-10 text-sm text-muted">Carregando tarefas...</p>
      } @else if (!groups().some((group) => group.tasks.length)) {
        <p class="mt-8 border border-dashed border-hairline p-8 text-center text-sm text-muted">
          Nenhum prazo pendente. Adicione uma tarefa ou aproveite o tempo livre.
        </p>
      } @else {
        <div class="grid gap-10 pt-8">
          @for (group of groups(); track group.title) {
            @if (group.tasks.length) {
              <section
                class="border-t-2 border-hairline pt-4"
                [class.border-rose-400]="group.title === 'Atrasadas'"
              >
                <header class="mb-4 flex items-center justify-between">
                  <h2 class="font-mono text-xs uppercase tracking-wider text-ink">
                    {{ group.title }}
                  </h2>
                  <span class="font-mono text-xs text-muted">{{ group.tasks.length }}</span>
                </header>
                <div class="grid gap-3 md:grid-cols-2">
                  @for (task of group.tasks; track task.id) {
                    <app-task-card
                      [task]="task"
                      (edit)="editTask($event)"
                      (toggle)="toggleTask($event)"
                      (remove)="removeTask($event)"
                    />
                  }
                </div>
              </section>
            }
          }
        </div>
      }
    </section>
  `,
})
export class DueDatesComponent {
  readonly service = inject(TaskService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly groups = computed<DueDateGroup[]>(() => {
    const today = this.dateKey(new Date());
    const nextWeek = this.dateKey(this.addDays(new Date(), 6));
    const openTasks = this.service.tasks().filter((task) => task.status !== 'Concluída');
    const byDueDate = (left: Task, right: Task) =>
      (left.dueDate ?? '').localeCompare(right.dueDate ?? '');
    const withDueDate = openTasks.filter((task) => task.dueDate).sort(byDueDate);

    return [
      { title: 'Atrasadas', tasks: withDueDate.filter((task) => task.dueDate! < today) },
      { title: 'Hoje', tasks: withDueDate.filter((task) => task.dueDate === today) },
      {
        title: 'Próximos 7 dias',
        tasks: withDueDate.filter((task) => task.dueDate! > today && task.dueDate! <= nextWeek),
      },
      { title: 'Mais adiante', tasks: withDueDate.filter((task) => task.dueDate! > nextWeek) },
      { title: 'Sem prazo', tasks: openTasks.filter((task) => !task.dueDate) },
    ];
  });

  constructor() {
    this.service
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ error: () => undefined });
  }

  editTask(id: number): void {
    void this.router.navigate(['/tarefas'], { queryParams: { editar: id } });
  }

  toggleTask(id: number): void {
    this.service
      .toggle(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({ error: () => undefined });
  }

  removeTask(id: number): void {
    if (confirm('Remover esta tarefa?')) {
      this.service
        .remove(id)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({ error: () => undefined });
    }
  }

  private dateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}
