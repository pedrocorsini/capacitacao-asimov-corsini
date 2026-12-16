import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskPriority, TaskStatus } from '../core/task';

@Component({ selector: 'app-task-form', standalone: true, imports: [FormsModule], template: `
  <form (ngSubmit)="submit()" class="mb-12 grid gap-x-5 gap-y-4 border border-hairline bg-surface p-5 md:grid-cols-12 md:p-7">
    <label class="text-sm font-medium text-ink md:col-span-5">Tarefa
      <input [(ngModel)]="title" name="title" required maxlength="100" placeholder="Digite o título da tarefa..." class="task-field" />
    </label>
    <label class="text-sm font-medium text-ink md:col-span-7">Descrição
      <input [(ngModel)]="description" name="description" placeholder="Opcional" class="task-field" />
    </label>
    <label class="text-sm font-medium text-ink md:col-span-4">Status
      <select [(ngModel)]="status" name="status" class="task-field"><option>Pendente</option><option>Em Andamento</option><option>Concluída</option></select>
    </label>
    <label class="text-sm font-medium text-ink md:col-span-4">Prioridade
      <select [(ngModel)]="priority" name="priority" class="task-field"><option>Baixa</option><option>Média</option><option>Alta</option></select>
    </label>
    <label class="text-sm font-medium text-ink md:col-span-4">Prazo
      <input [(ngModel)]="dueDate" name="dueDate" type="date" class="task-field" />
    </label>
    <div class="flex items-end gap-3 md:col-span-12">
      <button type="submit" [disabled]="!title.trim()" class="task-button task-button-primary w-fit disabled:cursor-not-allowed disabled:opacity-40">{{ task ? 'Salvar alterações' : 'Adicionar tarefa' }} <span aria-hidden="true">↗</span></button>
      @if (task) { <button type="button" (click)="cancel.emit()" class="task-button">Cancelar</button> }
    </div>
  </form>
` })
export class TaskFormComponent implements OnChanges {
  @Input() task: Task | null = null;
  @Output() saved = new EventEmitter<{ id?: string; title: string; description: string; status: TaskStatus; priority: TaskPriority; dueDate?: string }>();
  @Output() cancel = new EventEmitter<void>();

  title = '';
  description = '';
  status: TaskStatus = 'Pendente';
  priority: TaskPriority = 'Baixa';
  dueDate = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['task']) return;
    this.title = this.task?.title ?? '';
    this.description = this.task?.description ?? '';
    this.status = this.task?.status ?? 'Pendente';
    this.priority = this.task?.priority ?? 'Baixa';
    this.dueDate = this.task?.dueDate ?? '';
  }

  submit(): void {
    if (!this.title.trim()) return;
    this.saved.emit({ id: this.task?.id, title: this.title, description: this.description, status: this.status, priority: this.priority, dueDate: this.dueDate || undefined });
    this.reset();
  }

  reset(): void {
    this.title = '';
    this.description = '';
    this.status = 'Pendente';
    this.priority = 'Baixa';
    this.dueDate = '';
  }
}
