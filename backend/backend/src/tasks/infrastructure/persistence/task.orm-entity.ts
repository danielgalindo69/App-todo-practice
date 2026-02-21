import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';
import { TaskStatus } from '../../domain/enums/task-status.enum';

@Entity('tasks')
export class TaskOrmEntity {
    @PrimaryColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({
        type: 'enum',
        enum: TaskStatus,
        default: TaskStatus.IN_PROGRESS,
    })
    status: TaskStatus;

    @CreateDateColumn({ type: 'timestamp' })
    createdAt: Date;
}
