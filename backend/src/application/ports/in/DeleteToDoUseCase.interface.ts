import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {ToDoId} from "../../domain/models/ToDoId.js";


export interface DeleteToDoUseCaseInterface{
    deleteToDoById(id: ToDoId): Promise<NoContentResult>;
}
export const DELETE_TODO_USECASE = Symbol('DELETE_TODO_USECASE');