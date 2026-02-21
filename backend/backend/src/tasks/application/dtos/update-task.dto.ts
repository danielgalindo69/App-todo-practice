import { IsEnum, IsOptional, IsString } from 'class-validator';
import { TaskStatus } from '../../domain/enums/task-status.enum';

export class UpdateTaskDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsEnum(TaskStatus)
    @IsOptional()
    status?: TaskStatus;
}
