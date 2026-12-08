import { OmitType, PartialType } from '@nestjs/mapped-types';
import { ToDoDto } from './ToDoDto.js';
export class UpdateToDoDto extends PartialType(OmitType(ToDoDto, ['id'] as const)) {}