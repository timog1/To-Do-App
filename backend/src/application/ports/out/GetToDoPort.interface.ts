import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {ToDoId} from "../../domain/models/ToDoId.js";
import {ToDoResult} from "../../domain/results/ToDos/ToDoResult.js";


export interface GetToDoPortInterface {
    getToDoById(id: ToDoId): Promise<ToDoResult>;
}
export const GET_TODO_PORT = Symbol('GET_TODO_PORT');