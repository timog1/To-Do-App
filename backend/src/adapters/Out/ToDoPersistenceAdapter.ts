import {DeleteToDoPortInterface} from "../../application/ports/out/DeleteToDoPort.interface.js";
import {CreateToDoPortInterface} from "../../application/ports/out/CreateToDoPort.interface.js";
import {GetToDosPortInterface} from "../../application/ports/out/GetToDosPort.interface.js";
import {GetToDoPortInterface} from "../../application/ports/out/GetToDoPort.interface.js";
import {UpdateToDoPortInterface} from "../../application/ports/out/UpdateToDoPort.interface.js";
import {toDo} from "../../application/domain/models/ToDo.js";
import {NoContentResult} from "../../application/domain/results/NoContentResult.js";
import {ToDoId} from "../../application/domain/models/ToDoId.js";


import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {ToDoResult} from "../../application/domain/results/ToDos/ToDoResult.js";

import {ToDosResult} from "../../application/domain/results/ToDos/TodosResults.js";
import {ToDoDataTransferModel} from "./ToDoDataTransferModel.js";
import {Mapper} from "./Mapper.js";

@Injectable()
export class ToDoPersistenceAdapter
    implements
        CreateToDoPortInterface,
        DeleteToDoPortInterface,
        GetToDoPortInterface,
        GetToDosPortInterface,
        UpdateToDoPortInterface
{
    mapper: Mapper;
    constructor(
        @InjectRepository(ToDoDataTransferModel)
        private readonly todoRepository: Repository<ToDoDataTransferModel>,

    ) {this.mapper = new Mapper()}

    // CREATE
    async createToDo(todo: toDo): Promise<NoContentResult> {
        // Domain ToDo -> Database Entity
        const entity = this.mapToEntity(todo);

        await this.todoRepository.save(entity);

        return new NoContentResult();
    }

    // DELETE
    async deleteToDoById(id: ToDoId): Promise<NoContentResult> {
        await this.todoRepository.delete({
            id: id.id,
        });

        return new NoContentResult();
    }

    // GET ONE
    async getToDoById(id: ToDoId): Promise<ToDoResult> {
        const entity = await this.todoRepository.findOne({
            where: {
                id: id.id,
            },
        });

        if (!entity) {
            throw new NotFoundException('ToDo not found');
        }

        return new ToDoResult(this.mapToDomain(entity));
    }

    // GET ALL
    async getToDos(): Promise<ToDosResult> {
        const entities = await this.todoRepository.find();

        // Map database entities to domain objects
        const todos = entities.map(entity =>
            this.mapToDomain(entity),
        );

        return new ToDosResult(todos);
    }

    // UPDATE
    async updateToDo(todo: toDo): Promise<NoContentResult> {
        if (!todo.id) {
            throw new Error('Cannot update a ToDo without an id');
        }

        const result = await this.todoRepository.update(todo.id.id, {
            Title: todo.Title,
            Text: todo.Text,
            Done: todo.Done,
        });
        if (result.affected === 0) {
            throw new NotFoundException('ToDo not found');
        }

        return new NoContentResult();
    }


    private mapToEntity(todo: toDo): ToDoDataTransferModel {
        // Map your Domain ToDo to your TypeORM Entity
        return this.mapper.toModel(todo)
    }

    private mapToDomain(entity: ToDoDataTransferModel): toDo {

        return this.mapper.toDomain(entity);
    }
}
