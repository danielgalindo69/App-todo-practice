import { Task } from '../entities/task.entity';

export const TASK_REPOSITORY = Symbol('TASK_REPOSITORY');

export interface TaskRepositoryPort {
    findAll(): Promise<Task[]>;
    findById(id: string): Promise<Task | null>;
    save(task: Task): Promise<Task>;
    delete(id: string): Promise<void>;
}
