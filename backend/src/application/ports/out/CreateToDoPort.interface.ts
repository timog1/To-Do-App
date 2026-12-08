import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {toDo} from "../../domain/models/ToDo.js";


export interface CreateToDoPortInterface {
    createToDo(todo: toDo): Promise<NoContentResult>;
}
export const CREATE_TODO_PORT = Symbol('CREATE_TODO_PORT');