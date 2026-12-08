import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {ToDoId} from "../../domain/models/ToDoId.js";


export interface DeleteToDoPortInterface {
    deleteToDoById(id: ToDoId): Promise<NoContentResult>;
}
export const DELETE_TODO_PORT = Symbol('DELETE_TODO_PORT');