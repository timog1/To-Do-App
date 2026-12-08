import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {toDo} from "../../domain/models/ToDo.js";


export interface UpdateToDoUseCaseInterface{
   updateToDo(todo: toDo): Promise<NoContentResult>;
}
export const UPDATE_TODO_USECASE = Symbol('UPDATE_TODO_USECASE');