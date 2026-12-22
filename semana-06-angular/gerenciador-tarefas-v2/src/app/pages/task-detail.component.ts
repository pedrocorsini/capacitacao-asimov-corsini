import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TaskService } from '../core/task.service';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    @if (task(); as item) {
      <article class="mx-auto mt-14 max-w-3xl border border-hairline bg-surface p-7 md:p-10">
        <a routerLink="/tarefas" class="font-mono text-xs text-muted hover:text-accent"
          >← VOLTAR PARA TAREFAS</a
        >
        <p class="task-caption mt-12">DETALHE DA TAREFA</p>
        <h1 class="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">{{ item.title }}</h1>
        <p class="mt-5 leading-relaxed text-muted">{{ item.description || 'Sem descrição.' }}</p>
        <p class="mt-8 border-t border-hairline pt-5 font-mono text-xs text-muted">
          Status: {{ item.status }} · Prioridade: {{ item.priority }} · Criada em
          {{ item.createdAt | date: 'dd/MM/yyyy' }}
        </p>
        @if (item.dueDate) {
          <p class="mt-3 font-mono text-xs text-accent">
            Prazo: {{ item.dueDate | date: 'dd/MM/yyyy' }}
          </p>
        }
      </article>
    } @else {
      <div class="mx-auto mt-14 max-w-3xl border border-hairline bg-surface p-8">
        <p>Tarefa não encontrada.</p>
        <a routerLink="/tarefas" class="mt-3 inline-block text-accent">Voltar à lista</a>
      </div>
    }
  `,
})
export class TaskDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(TaskService);
  readonly task = computed(() => this.service.find(Number(this.route.snapshot.paramMap.get('id'))));

  constructor() {
    this.service
      .list()
      .pipe(takeUntilDestroyed())
      .subscribe({ error: () => undefined });
  }
}
