import {NoContentResult} from "../../domain/results/NoContentResult.js";
import {ToDosResult} from "../../domain/results/ToDos/TodosResults.js";


export interface GetToDosPortInterface {
    getToDos(): Promise<ToDosResult>;
}
export const GET_TODOS_PORT = Symbol('GET_TODOS_PORT');