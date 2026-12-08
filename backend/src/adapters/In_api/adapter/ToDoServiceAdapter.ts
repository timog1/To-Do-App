import { Inject, Injectable } from '@nestjs/common';

import { CREATE_TODO_USECASE } from '../../../application/ports/in/CreateToDoUseCase.interface.js';
import { DELETE_TODO_USECASE } from '../../../application/ports/in/DeleteToDoUseCase.interface.js';
import { GET_TODO_USECASE } from '../../../application/ports/in/GetToDoUseCase.interface.js';
import { GET_TODOS_USECASE } from '../../../application/ports/in/GetToDosUseCase.interface.js';
import { UPDATE_TODO_USECASE } from '../../../application/ports/in/UpdateToDoUseCase.interface.js';

import type { CreateToDoUseCaseInterface } from '../../../application/ports/in/CreateToDoUseCase.interface.js';
import type { DeleteToDoUseCaseInterface } from '../../../application/ports/in/DeleteToDoUseCase.interface.js';
import type { GetToDoUseCaseInterface } from '../../../application/ports/in/GetToDoUseCase.interface.js';
import type { GetToDosUseCaseInterface } from '../../../application/ports/in/GetToDosUseCase.interface.js';
import type { UpdateToDoUseCaseInterface } from '../../../application/ports/in/UpdateToDoUseCase.interface.js';
import { toDo } from '../../../application/domain/models/ToDo.js';
import { ToDoId } from '../../../application/domain/models/ToDoId.js';
import { CreateToDoDto } from '../models/CreateToDoDTO.js';
import { UpdateToDoDto } from '../models/UpdateToDoDTO.js';
import { ToDoMapper } from './ToDoMapper.js';

@Injectable()
export class ToDoServiceAdapter {
    constructor(
        @Inject(CREATE_TODO_USECASE)
        private readonly createToDoUseCase: CreateToDoUseCaseInterface,

        @Inject(DELETE_TODO_USECASE)
        private readonly deleteToDoUseCase: DeleteToDoUseCaseInterface,

        @Inject(GET_TODO_USECASE)
        private readonly getToDoUseCase: GetToDoUseCaseInterface,

        @Inject(GET_TODOS_USECASE)
        private readonly getToDosUseCase: GetToDosUseCaseInterface,

        @Inject(UPDATE_TODO_USECASE)
        private readonly updateToDoUseCase: UpdateToDoUseCaseInterface,
    ) {}


    create(todo: CreateToDoDto) {
        return this.createToDoUseCase.createToDo(ToDoMapper.toDomainModel(todo));
    }


    async findAll() {
        const result = await this.getToDosUseCase.getToDos();
        return result.ToDoResult().map(todo => ToDoMapper.toResultModel(todo));
    }


    async findOne(id: number) {
        const result = await this.getToDoUseCase.getToDoById(new ToDoId(id));
        return ToDoMapper.toResultModel(result.ToDoResult());
    }


    async update(id: number, todo: UpdateToDoDto) {
        const existing = (await this.getToDoUseCase.getToDoById(new ToDoId(id))).ToDoResult();
        const updated = new toDo(
            todo.title ?? existing.Title,
            new ToDoId(id),
            todo.description ?? existing.Text,
            todo.done ?? existing.Done,
        );
        return this.updateToDoUseCase.updateToDo(updated);
    }

    remove(id: number) {

        return this.deleteToDoUseCase.deleteToDoById(new ToDoId(id));
    }
}