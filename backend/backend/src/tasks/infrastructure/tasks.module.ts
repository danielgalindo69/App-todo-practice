import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksController } from './controllers/tasks.controller';
import { TaskOrmEntity } from './persistence/task.orm-entity';
import { TaskRepositoryImpl } from './persistence/task.repository.impl';
import { TASK_REPOSITORY } from '../domain/repositories/task.repository.port';
import { CreateTaskUseCase } from '../application/use-cases/create-task.use-case';
import { GetAllTasksUseCase } from '../application/use-cases/get-all-tasks.use-case';
import { UpdateTaskStatusUseCase } from '../application/use-cases/update-task-status.use-case';

@Module({
    imports: [TypeOrmModule.forFeature([TaskOrmEntity])],
    controllers: [TasksController],
    providers: [
        // Proveedor del repositorio: Interface === Implementación
        {
            provide: TASK_REPOSITORY,
            useClass: TaskRepositoryImpl,
        },
        // Casos de uso
        CreateTaskUseCase,
        GetAllTasksUseCase,
        UpdateTaskStatusUseCase,
    ],
})
export class TasksModule { }
