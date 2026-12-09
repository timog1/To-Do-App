import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ToDo} from './ToDo/ToDo';
import {Todo} from '../../todos/models/todo.model';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [ToDo],
  templateUrl: './ToDosAnzeige.html',
})

export class ToDosAnzeige {
  @Input({required: true}) todos: Todo[] = [];
  @Output() updateTodo = new EventEmitter<Todo>();
  @Output() deleteTodo = new EventEmitter<Todo>();

  updateToDo = (todo: Todo): void => {
    this.updateTodo.emit(todo);
  };

  deleteToDo = (todo: Todo): void => {
    this.deleteTodo.emit(todo);
  };
}
