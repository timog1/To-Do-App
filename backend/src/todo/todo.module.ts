
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ToDoDataTransferModel } from '../adapters/Out/ToDoDataTransferModel.js';
import { ToDoPersistenceAdapter } from '../adapters/Out/ToDoPersistenceAdapter.js';

import { CREATE_TODO_PORT } from '../application/ports/out/CreateToDoPort.interface.js';
import { DELETE_TODO_PORT } from '../application/ports/out/DeleteToDoPort.interface.js';
import { GET_TODO_PORT } from '../application/ports/out/GetToDoPort.interface.js';
import { GET_TODOS_PORT } from '../application/ports/out/GetToDosPort.interface.js';
import { UPDATE_TODO_PORT } from '../application/ports/out/UpdateToDoPort.interface.js';
import {ToDoServiceAdapter} from "../adapters/In_api/adapter/ToDoServiceAdapter.js";
import { ToDoService } from '../application/domain/ToDoService.js';
import {CREATE_TODO_USECASE} from "../application/ports/in/CreateToDoUseCase.interface.js";
import {DELETE_TODO_USECASE} from "../application/ports/in/DeleteToDoUseCase.interface.js";
import {GET_TODOS_USECASE} from "../application/ports/in/GetToDosUseCase.interface.js";
import {UPDATE_TODO_USECASE} from "../application/ports/in/UpdateToDoUseCase.interface.js";
import {GET_TODO_USECASE} from "../application/ports/in/GetToDoUseCase.interface.js";
import { ToDoController } from '../adapters/In_api/ToDo.controller.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([ToDoDataTransferModel]),
    ],

    controllers: [ToDoController],

    providers: [
        ToDoPersistenceAdapter,
        ToDoService,
        ToDoServiceAdapter,
        {
            provide: CREATE_TODO_PORT,
            useExisting: ToDoPersistenceAdapter,
        },
        {
            provide: DELETE_TODO_PORT,
            useExisting: ToDoPersistenceAdapter,
        },
        {
            provide: GET_TODO_PORT,
            useExisting: ToDoPersistenceAdapter,
        },
        {
            provide: GET_TODOS_PORT,
            useExisting: ToDoPersistenceAdapter,
        },
        {
            provide: UPDATE_TODO_PORT,
            useExisting: ToDoPersistenceAdapter,
        },
        {
            provide: CREATE_TODO_USECASE,
            useExisting: ToDoService,
        },
        {
            provide: DELETE_TODO_USECASE,
            useExisting: ToDoService,
        },
        {
            provide: GET_TODO_USECASE,
            useExisting: ToDoService,
        },
        {
            provide: GET_TODOS_USECASE,
            useExisting: ToDoService,
        },
        {
            provide: UPDATE_TODO_USECASE,
            useExisting: ToDoService,
        },
    ],

    exports: [
        CREATE_TODO_PORT,
        DELETE_TODO_PORT,
        GET_TODO_PORT,
        GET_TODOS_PORT,
        UPDATE_TODO_PORT,
        CREATE_TODO_USECASE,
        DELETE_TODO_USECASE,
        GET_TODO_USECASE,
        GET_TODOS_USECASE,
        UPDATE_TODO_USECASE,
    ],
})
export class ToDoModule {}
