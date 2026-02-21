import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskRepositoryPort } from '../../domain/repositories/task.repository.port';
import { Task } from '../../domain/entities/task.entity';
import { TaskOrmEntity } from './task.orm-entity';

@Injectable()
export class TaskRepositoryImpl implements TaskRepositoryPort {
    constructor(
        @InjectRepository(TaskOrmEntity)
        private readonly ormRepository: Repository<TaskOrmEntity>,
    ) { }

    private mapToDomain(ormEntity: TaskOrmEntity): Task {
        return new Task(
            ormEntity.id,
            ormEntity.title,
            ormEntity.status,
            ormEntity.createdAt,
        );
    }

    private mapToOrm(domainEntity: Task): TaskOrmEntity {
        const ormEntity = new TaskOrmEntity();
        ormEntity.id = domainEntity.id;
        ormEntity.title = domainEntity.title;
        ormEntity.status = domainEntity.status;
        ormEntity.createdAt = domainEntity.createdAt;
        return ormEntity;
    }

    async findAll(): Promise<Task[]> {
        const ormTasks = await this.ormRepository.find({ order: { createdAt: 'DESC' } });
        return ormTasks.map(this.mapToDomain);
    }

    async findById(id: string): Promise<Task | null> {
        const ormTask = await this.ormRepository.findOne({ where: { id } });
        return ormTask ? this.mapToDomain(ormTask) : null;
    }

    async save(task: Task): Promise<Task> {
        const ormEntity = this.mapToOrm(task);
        const savedEntity = await this.ormRepository.save(ormEntity);
        return this.mapToDomain(savedEntity);
    }

    async delete(id: string): Promise<void> {
        await this.ormRepository.delete(id);
    }
}
