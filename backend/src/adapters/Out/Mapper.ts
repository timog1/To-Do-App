import {toDo} from "../../application/domain/models/ToDo.js";
import {ToDoDataTransferModel} from "./ToDoDataTransferModel.js";
import {ToDoId} from "../../application/domain/models/ToDoId.js";


export class Mapper{
    toModel(model: toDo): ToDoDataTransferModel{
        let newModel = new ToDoDataTransferModel()
        if (model.id) {
            newModel.id = model.id.id;
        }
        newModel.Title = model.Title
        newModel.Text = model.Text
        newModel.Done = model.Done
        return newModel
    }
    toDomain(model: ToDoDataTransferModel): toDo{
        return new toDo(model.Title, new ToDoId(model.id), model.Text, model.Done)
    }

}