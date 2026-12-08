import { toDo } from "../../models/ToDo.js";
import {SingleModelResult} from "../SingleModelResult.js";


export class ToDoResult extends SingleModelResult<toDo>{
    constructor(result: toDo){
        super(result)
    }
    public ToDoResult(): toDo{
        return this.result
    }
}