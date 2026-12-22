export type TaskStatus = 'Pendente' | 'Em Andamento' | 'Concluída';
export type TaskPriority = 'Baixa' | 'Média' | 'Alta';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  dueDate?: string;
}

export type TaskInput = Omit<Task, 'id' | 'createdAt'>;

export interface TasksState {
  items: Task[];
  loading: boolean;
  error: string | null;
}
