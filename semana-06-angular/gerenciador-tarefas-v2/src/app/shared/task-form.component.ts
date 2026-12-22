import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task, TaskInput, TaskPriority, TaskStatus } from '../core/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form
      [formGroup]="form"
      (ngSubmit)="submit()"
      class="mb-12 grid gap-x-5 gap-y-4 border border-hairline bg-surface p-5 md:grid-cols-12 md:p-7"
    >
      <label class="text-sm font-medium text-ink md:col-span-5"
        >Tarefa
        <input
          formControlName="title"
          maxlength="100"
          placeholder="Digite o título da tarefa..."
          class="task-field"
        />
        @if (form.controls.title.touched && form.controls.title.invalid) {
          <span class="mt-1 block text-xs text-rose-400">Informe ao menos 3 caracteres.</span>
        }
      </label>
      <label class="text-sm font-medium text-ink md:col-span-7"
        >Descrição
        <input formControlName="description" placeholder="Opcional" class="task-field" />
      </label>
      <label class="text-sm font-medium text-ink md:col-span-4"
        >Status
        <select formControlName="status" class="task-field">
          <option>Pendente</option>
          <option>Em Andamento</option>
          <option>Concluída</option>
        </select>
      </label>
      <label class="text-sm font-medium text-ink md:col-span-4"
        >Prioridade
        <select formControlName="priority" class="task-field">
          <option>Baixa</option>
          <option>Média</option>
          <option>Alta</option>
        </select>
      </label>
      <label class="text-sm font-medium text-ink md:col-span-4"
        >Prazo
        <input formControlName="dueDate" type="date" class="task-field" />
      </label>
      <div class="flex items-end gap-3 md:col-span-12">
        <button
          type="submit"
          [disabled]="form.invalid"
          class="task-button task-button-primary w-fit disabled:cursor-not-allowed disabled:opacity-40"
        >
          {{ task ? 'Salvar alterações' : 'Adicionar tarefa' }} <span aria-hidden="true">↗</span>
        </button>
        @if (task) {
          <button type="button" (click)="cancel.emit()" class="task-button">Cancelar</button>
        }
      </div>
    </form>
  `,
})
export class TaskFormComponent implements OnChanges {
  private readonly fb = inject(FormBuilder);
  @Input() task: Task | null = null;
  @Output() saved = new EventEmitter<TaskInput>();
  @Output() cancel = new EventEmitter<void>();

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    description: [''],
    status: ['Pendente' as TaskStatus],
    priority: ['Baixa' as TaskPriority],
    dueDate: [''],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['task']) return;
    this.form.reset({
      title: this.task?.title ?? '',
      description: this.task?.description ?? '',
      status: this.task?.status ?? 'Pendente',
      priority: this.task?.priority ?? 'Baixa',
      dueDate: this.task?.dueDate ?? '',
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.saved.emit({ ...value, dueDate: value.dueDate || undefined });
    this.form.reset({
      title: '',
      description: '',
      status: 'Pendente',
      priority: 'Baixa',
      dueDate: '',
    });
  }
}
