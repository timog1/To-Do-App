import { OmitType } from '@nestjs/mapped-types';
import { ToDoDto } from './ToDoDto.js';
export class CreateToDoDto extends OmitType(ToDoDto, ['id', 'done'] as const) {}