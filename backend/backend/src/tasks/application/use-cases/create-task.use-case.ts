import { Injectable, Inject } from '@nestjs/common';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.port';
import type { TaskRepositoryPort } from '../../domain/repositories/task.repository.port';
import { Task } from '../../domain/entities/task.entity';
import { CreateTaskDto } from '../dtos/create-task.dto';
import { TaskStatus } from '../../domain/enums/task-status.enum';
import { v4 as uuidv4 } from 'uuid'; // Puedes usar crypto.randomUUID() en Node 15+

@Injectable()
export class CreateTaskUseCase {
    constructor(
        @Inject(TASK_REPOSITORY)
        private readonly taskRepository: TaskRepositoryPort,
    ) { }

    async execute(dto: CreateTaskDto): Promise<Task> {
        const task = new Task(
            crypto.randomUUID(), // Generando ID
            dto.title,
            TaskStatus.IN_PROGRESS,
            new Date(),
        );

        return this.taskRepository.save(task);
    }
}
