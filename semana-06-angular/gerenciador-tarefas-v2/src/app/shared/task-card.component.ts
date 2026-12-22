import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Task } from '../core/task';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <article class="task-card flex flex-wrap items-start justify-between gap-5">
      <div class="min-w-0">
        <a
          [routerLink]="['/tarefas', task.id]"
          class="text-lg font-semibold tracking-tight text-ink hover:text-accent"
          >{{ task.title }}</a
        >
        <p class="mt-2 max-w-2xl leading-relaxed text-muted">
          {{ task.description || 'Sem descrição' }}
        </p>
        <p
          class="mt-4 flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-wider text-muted"
        >
          <span class="border px-2 py-1" [class]="statusTagClass">{{ task.status }}</span>
          <span class="border px-2 py-1" [class]="priorityTagClass"
            >Prioridade {{ task.priority }}</span
          >
          <span>{{ task.createdAt | date: 'dd/MM/yyyy' }}</span>
        </p>
        @if (task.dueDate) {
          <p class="mt-2 font-mono text-[0.62rem] text-muted">
            PRAZO · {{ task.dueDate | date: 'dd/MM/yyyy' }}
          </p>
        }
      </div>
      <div class="flex flex-wrap gap-2">
        <button type="button" (click)="edit.emit(task.id)" class="task-button">Editar</button>
        <button type="button" (click)="toggle.emit(task.id)" class="task-button">
          {{
            task.status === 'Concluída'
              ? 'Reabrir'
              : task.status === 'Pendente'
                ? 'Iniciar'
                : 'Concluir'
          }}
        </button>
        <button
          type="button"
          (click)="remove.emit(task.id)"
          aria-label="Remover tarefa"
          class="task-button task-button-danger"
        >
          Remover
        </button>
      </div>
    </article>
  `,
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggle = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();
  @Output() edit = new EventEmitter<number>();

  get statusTagClass(): string {
    const colors = {
      Pendente: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
      'Em Andamento': 'border-sky-400/30 bg-sky-400/10 text-sky-300',
      Concluída: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    };
    return colors[this.task.status];
  }

  get priorityTagClass(): string {
    const colors = {
      Baixa: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
      Média: 'border-orange-400/30 bg-orange-400/10 text-orange-300',
      Alta: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
    };
    return colors[this.task.priority];
  }
}
