
import { Inject, Injectable } from '@nestjs/common';

import { CREATE_TODO_PORT, type CreateToDoPortInterface } from '../ports/out/CreateToDoPort.interface.js';
import { DELETE_TODO_PORT, type DeleteToDoPortInterface } from '../ports/out/DeleteToDoPort.interface.js';
import { GET_TODO_PORT, type GetToDoPortInterface } from '../ports/out/GetToDoPort.interface.js';
import { GET_TODOS_PORT, type GetToDosPortInterface } from '../ports/out/GetToDosPort.interface.js';
import { UPDATE_TODO_PORT, type UpdateToDoPortInterface } from '../ports/out/UpdateToDoPort.interface.js';
import type { CreateToDoUseCaseInterface } from '../ports/in/CreateToDoUseCase.interface.js';
import type { DeleteToDoUseCaseInterface } from '../ports/in/DeleteToDoUseCase.interface.js';
import type { GetToDoUseCaseInterface } from '../ports/in/GetToDoUseCase.interface.js';
import type { GetToDosUseCaseInterface } from '../ports/in/GetToDosUseCase.interface.js';
import type { UpdateToDoUseCaseInterface } from '../ports/in/UpdateToDoUseCase.interface.js';
import { toDo } from './models/ToDo.js';
import { ToDoId } from './models/ToDoId.js';
import { NoContentResult } from './results/NoContentResult.js';
import { ToDoResult } from './results/ToDos/ToDoResult.js';
import { ToDosResult } from './results/ToDos/TodosResults.js';

@Injectable()
export class ToDoService implements
    DeleteToDoUseCaseInterface,
    CreateToDoUseCaseInterface,
    GetToDosUseCaseInterface,
    GetToDoUseCaseInterface,
    UpdateToDoUseCaseInterface {
    constructor(
        @Inject(DELETE_TODO_PORT)
        private readonly deleteToDoPort: DeleteToDoPortInterface,
        @Inject(CREATE_TODO_PORT)
        private readonly createToDoPort: CreateToDoPortInterface,
        @Inject(GET_TODOS_PORT)
        private readonly getToDosPort: GetToDosPortInterface,
        @Inject(GET_TODO_PORT)
        private readonly getToDoPort: GetToDoPortInterface,
        @Inject(UPDATE_TODO_PORT)
        private readonly updateToDoPort: UpdateToDoPortInterface,
    ) {}

    createToDo(todo: toDo): Promise<NoContentResult> {
        return this.createToDoPort.createToDo(todo);
    }

    deleteToDoById(id: ToDoId): Promise<NoContentResult> {
        return this.deleteToDoPort.deleteToDoById(id);
    }

    getToDoById(id: ToDoId): Promise<ToDoResult> {
        return this.getToDoPort.getToDoById(id);
    }

    getToDos(): Promise<ToDosResult> {
        return this.getToDosPort.getToDos();
    }

    updateToDo(todo: toDo): Promise<NoContentResult> {
        return this.updateToDoPort.updateToDo(todo);
    }
}