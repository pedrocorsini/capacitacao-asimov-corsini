import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, map, tap, throwError } from 'rxjs';
import { Task, TaskInput, TasksState } from './task';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly api = 'http://localhost:3333/tasks';
  private readonly state = signal<TasksState>({ items: [], loading: false, error: null });

  readonly tasks = computed(() => this.state().items);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);
  readonly count = computed(() => this.tasks().length);

  list(): Observable<Task[]> {
    this.state.update((state) => ({ ...state, loading: true, error: null }));
    return this.http.get<Task[]>(this.api).pipe(
      map((items) => items.map((task) => this.normalizeTask(task))),
      tap((items) => this.state.update((state) => ({ ...state, items }))),
      catchError((error: unknown) => {
        this.state.update((state) => ({
          ...state,
          error: 'Não foi possível carregar as tarefas.',
        }));
        return throwError(() => error);
      }),
      finalize(() => this.state.update((state) => ({ ...state, loading: false }))),
    );
  }

  create(input: TaskInput): Observable<Task> {
    const task = { ...input, createdAt: new Date().toISOString() };
    const request = this.http
      .post<Task>(this.api, task)
      .pipe(map((created) => this.normalizeTask(created)));
    return this.mutate(request, (created) => [created, ...this.tasks()]);
  }

  update(id: number, input: TaskInput): Observable<Task> {
    const current = this.tasks().find((task) => task.id === id);
    const request = this.http
      .put<Task>(`${this.api}/${id}`, { ...current, ...input })
      .pipe(map((updated) => this.normalizeTask(updated)));
    return this.mutate(request, (updated) =>
      this.tasks().map((task) => (task.id === id ? updated : task)),
    );
  }

  toggle(id: number): Observable<Task> {
    const task = this.tasks().find((item) => item.id === id);
    if (!task) return throwError(() => new Error('Tarefa não encontrada.'));
    const status = {
      Pendente: 'Em Andamento',
      'Em Andamento': 'Concluída',
      Concluída: 'Pendente',
    } as const;
    return this.update(id, { ...task, status: status[task.status] });
  }

  remove(id: number): Observable<void> {
    return this.mutate(this.http.delete<void>(`${this.api}/${id}`), () =>
      this.tasks().filter((task) => task.id !== id),
    );
  }

  find(id: number): Task | undefined {
    return this.tasks().find((task) => String(task.id) === String(id));
  }

  private normalizeTask(task: Task): Task {
    return { ...task, id: Number(task.id) };
  }

  private mutate<T>(request: Observable<T>, update: (result: T) => Task[]): Observable<T> {
    this.state.update((state) => ({ ...state, loading: true, error: null }));
    return request.pipe(
      tap((result) => this.state.update((state) => ({ ...state, items: update(result) }))),
      catchError((error: unknown) => {
        this.state.update((state) => ({ ...state, error: 'Não foi possível salvar a alteração.' }));
        return throwError(() => error);
      }),
      finalize(() => this.state.update((state) => ({ ...state, loading: false }))),
    );
  }
}
