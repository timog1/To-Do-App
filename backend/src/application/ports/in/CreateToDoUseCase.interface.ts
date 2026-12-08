import { NoContentResult } from '../../domain/results/NoContentResult.js';
import { toDo } from '../../domain/models/ToDo.js';

export interface CreateToDoUseCaseInterface {
    createToDo(todo: toDo): Promise<NoContentResult>;
}

export const CREATE_TODO_USECASE = Symbol('CREATE_TODO_USECASE');