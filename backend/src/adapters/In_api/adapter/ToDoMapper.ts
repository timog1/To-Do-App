import {toDo} from "../../../application/domain/models/ToDo.js";
import {CreateToDoDto} from "../models/CreateToDoDTO.js";
import {ToDoDto} from "../models/ToDoDto.js";


export class ToDoMapper{

    static toDomainModel(todo: CreateToDoDto): toDo{
        return new toDo(todo.title, undefined, todo.description, false);
    }
    static toResultModel(todo: toDo): ToDoDto{
        const result = new ToDoDto();
        result.id = todo.id?.id;
        result.title = todo.Title;
        result.description = todo.Text;
        result.done = todo.Done;
        return result;
    }


}