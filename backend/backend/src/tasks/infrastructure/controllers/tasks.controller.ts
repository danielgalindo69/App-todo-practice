import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CreateTaskUseCase } from '../../application/use-cases/create-task.use-case';
import { GetAllTasksUseCase } from '../../application/use-cases/get-all-tasks.use-case';
import { UpdateTaskStatusUseCase } from '../../application/use-cases/update-task-status.use-case';
import { CreateTaskDto } from '../../application/dtos/create-task.dto';
import { UpdateTaskDto } from '../../application/dtos/update-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(
        private readonly createTaskUseCase: CreateTaskUseCase,
        private readonly getAllTasksUseCase: GetAllTasksUseCase,
        private readonly updateTaskStatusUseCase: UpdateTaskStatusUseCase,
    ) { }

    @Post()
    async create(@Body() createDto: CreateTaskDto) {
        return this.createTaskUseCase.execute(createDto);
    }

    @Get()
    async findAll() {
        return this.getAllTasksUseCase.execute();
    }

    @Patch(':id/status')
    async updateStatus(
        @Param('id') id: string,
        @Body() updateDto: UpdateTaskDto,
    ) {
        return this.updateTaskStatusUseCase.execute(id, updateDto);
    }
}
