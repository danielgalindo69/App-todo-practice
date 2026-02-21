import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { TASK_REPOSITORY } from '../../domain/repositories/task.repository.port';
import type { TaskRepositoryPort } from '../../domain/repositories/task.repository.port';
import { Task } from '../../domain/entities/task.entity';
import { UpdateTaskDto } from '../dtos/update-task.dto';

@Injectable()
export class UpdateTaskStatusUseCase {
    constructor(
        @Inject(TASK_REPOSITORY)
        private readonly taskRepository: TaskRepositoryPort,
    ) { }

    async execute(id: string, dto: UpdateTaskDto): Promise<Task> {
        const task = await this.taskRepository.findById(id);

        if (!task) {
            throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
        }

        if (dto.status) {
            task.status = dto.status;
        }
        if (dto.title) {
            task.title = dto.title;
        }

        return this.taskRepository.save(task);
    }
}
