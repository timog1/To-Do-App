import {ToDoId} from "../../domain/models/ToDoId.js";
import {ToDoResult} from "../../domain/results/ToDos/ToDoResult.js";


export interface GetToDoUseCaseInterface{
    getToDoById(id: ToDoId): Promise<ToDoResult>;
}
export const GET_TODO_USECASE = Symbol('GET_TODO_USECASE');