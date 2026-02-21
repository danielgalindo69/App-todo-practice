import { TaskStatus } from '../enums/task-status.enum';

export class Task {
    constructor(
        public readonly id: string,
        public title: string,
        public status: TaskStatus,
        public readonly createdAt: Date,
    ) { }
}
