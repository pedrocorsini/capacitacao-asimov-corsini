import { Injectable, computed, signal } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from './task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly storageKey = 'gerenciador-tarefas';
  readonly tasks = signal<Task[]>(this.loadTasks());
  readonly count = computed(() => this.tasks().length);

  add(title: string, description: string, status: TaskStatus, priority: TaskPriority, dueDate?: string): void {
    this.tasks.update(tasks => [{ id: crypto.randomUUID(), title: title.trim(), description: description.trim(), status, priority, dueDate: dueDate || undefined, createdAt: new Date() }, ...tasks]);
    this.saveTasks();
  }
  update(id: string, title: string, description: string, status: TaskStatus, priority: TaskPriority, dueDate?: string): void {
    this.tasks.update(tasks => tasks.map(task => task.id === id
      ? { ...task, title: title.trim(), description: description.trim(), status, priority, dueDate: dueDate || undefined }
      : task));
    this.saveTasks();
  }
  toggle(id: string): void {
    this.tasks.update(tasks => tasks.map(task => {
      if (task.id !== id) return task;
      const next: Record<TaskStatus, TaskStatus> = { 'Pendente': 'Em Andamento', 'Em Andamento': 'Concluída', 'Concluída': 'Pendente' };
      return { ...task, status: next[task.status] };
    }));
    this.saveTasks();
  }
  remove(id: string): void {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
    this.saveTasks();
  }
  find(id: string): Task | undefined { return this.tasks().find(task => task.id === id); }

  private saveTasks(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tasks()));
  }

  private loadTasks(): Task[] {
    const savedTasks = localStorage.getItem(this.storageKey);
    if (!savedTasks) return [];

    try {
      return (JSON.parse(savedTasks) as Task[]).map(task => ({
        ...task,
        createdAt: new Date(task.createdAt),
      }));
    } catch {
      return [];
    }
  }
}
