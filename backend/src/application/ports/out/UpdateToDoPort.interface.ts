import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {ToDoId} from "../../domain/models/ToDoId.js";
import {toDo} from "../../domain/models/ToDo.js";


export interface UpdateToDoPortInterface {
   updateToDo(todo: toDo): Promise<NoContentResult>;
}
export const UPDATE_TODO_PORT = Symbol('UPDATE_TODO_PORT');