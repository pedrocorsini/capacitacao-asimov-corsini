import { Component, computed, input } from '@angular/core';
import { Task } from '../core/task';

@Component({
  selector: 'app-task-stats',
  standalone: true,
  template: `
    <div class="mb-8 grid gap-3 sm:grid-cols-3">
      <article class="border border-hairline bg-surface p-4">
        <p class="task-caption">TOTAL</p>
        <p class="mt-2 text-2xl font-semibold">{{ tasks().length }}</p>
      </article>
      <article class="border border-hairline bg-surface p-4">
        <p class="task-caption">EM ABERTO</p>
        <p class="mt-2 text-2xl font-semibold">{{ openCount() }}</p>
      </article>
      <article class="border border-hairline bg-surface p-4">
        <p class="task-caption">CONCLUÍDAS</p>
        <p class="mt-2 text-2xl font-semibold">{{ doneCount() }}</p>
      </article>
    </div>
  `,
})
export class TaskStatsComponent {
  readonly tasks = input.required<Task[]>();
  readonly openCount = computed(
    () => this.tasks().filter((task) => task.status !== 'Concluída').length,
  );
  readonly doneCount = computed(
    () => this.tasks().filter((task) => task.status === 'Concluída').length,
  );
}
