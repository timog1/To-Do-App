
import {CollectionModelResult} from "../CollectionModelResult.js";
import {toDo} from "../../models/ToDo.js";


export class ToDosResult extends CollectionModelResult<toDo>{
    constructor(result: toDo[]){
        super(result)
    }
    public ToDoResult(): toDo[]{
        return this.result
    }
}