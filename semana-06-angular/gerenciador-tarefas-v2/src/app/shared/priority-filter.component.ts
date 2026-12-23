import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskPriority } from '../core/task';

@Component({
  selector: 'app-priority-filter',
  standalone: true,
  template: `
    <label class="flex items-center gap-3 font-mono text-xs text-muted"
      >PRIORIDADE
      <select
        [value]="priority"
        (change)="changed.emit($any($event.target).value)"
        class="border border-hairline bg-surface px-3 py-2 text-ink"
      >
        <option value="Todas">Todas</option>
        <option value="Baixa">Baixa</option>
        <option value="Média">Média</option>
        <option value="Alta">Alta</option>
      </select>
    </label>
  `,
})
export class PriorityFilterComponent {
  @Input() priority: TaskPriority | 'Todas' = 'Todas';
  @Output() changed = new EventEmitter<TaskPriority | 'Todas'>();
}
