import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskStatus } from '../core/task';

@Component({
  selector: 'app-status-filter',
  standalone: true,
  template: `
    <label class="flex items-center gap-3 font-mono text-xs text-muted"
      >STATUS
      <select
        [value]="status"
        (change)="changed.emit($any($event.target).value)"
        class="border border-hairline bg-surface px-3 py-2 text-ink"
      >
        <option value="Todas">Todas</option>
        <option value="Pendente">Pendente</option>
        <option value="Em Andamento">Em Andamento</option>
        <option value="Concluída">Concluída</option>
      </select>
    </label>
  `,
})
export class StatusFilterComponent {
  @Input() status: TaskStatus | 'Todas' = 'Todas';
  @Output() changed = new EventEmitter<TaskStatus | 'Todas'>();
}
