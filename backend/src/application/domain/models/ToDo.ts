import {ToDoId} from "./ToDoId.js";

export class toDo{
    public Title: string;
    public Text: string ;
    public id?: ToDoId;
    public Done: boolean;
    constructor(Title: string, id?: ToDoId, Text?: string, Done = false) {
        this.Text = Text || "";
        this.Title =  Title;
        this.id = id;
        this.Done = Done;
    }
}