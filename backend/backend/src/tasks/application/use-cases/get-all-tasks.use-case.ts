import { Injectable, Inject } from '@nestjs/common';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.port';
import type { TaskRepositoryPort } from '../../domain/repositories/task.repository.port';
import { Task } from '../../domain/entities/task.entity';

@Injectable()
export class GetAllTasksUseCase {
    constructor(
        @Inject(TASK_REPOSITORY)
        private readonly taskRepository: TaskRepositoryPort,
    ) { }

    async execute(): Promise<Task[]> {
        return this.taskRepository.findAll();
    }
}
