import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'taskCount', standalone: true })
export class TaskCountPipe implements PipeTransform {
  transform(count: number): string {
    return `${count} ${count === 1 ? 'tarefa' : 'tarefas'}`;
  }
}
