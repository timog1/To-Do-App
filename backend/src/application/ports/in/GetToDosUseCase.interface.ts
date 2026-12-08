import {ToDosResult} from "../../domain/results/ToDos/TodosResults.js";


export interface GetToDosUseCaseInterface{
    getToDos(): Promise<ToDosResult>;
}
export const GET_TODOS_USECASE = Symbol('GET_TODOS_USECASE');