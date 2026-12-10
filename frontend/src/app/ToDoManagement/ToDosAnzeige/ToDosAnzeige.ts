import {Component, EventEmitter, Input, Output} from '@angular/core';
import {ToDo} from './ToDo/ToDo';
import {Todo} from '../../todos/models/todo.model';
import {ErrorMessage} from '../ErrorMessage/ErrorMessage';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [ToDo, ErrorMessage],
  templateUrl: './ToDosAnzeige.html',
})

export class ToDosAnzeige {
  @Input({required: true}) todos: Todo[] = [];
  @Input() errorMessage: string | null = null;
  @Output() updateTodo = new EventEmitter<Todo>();
  @Output() deleteTodo = new EventEmitter<Todo>();

  updateToDo = (todo: Todo): void => {
    this.updateTodo.emit(todo);
  };

  deleteToDo = (todo: Todo): void => {
    this.deleteTodo.emit(todo);
  };
}
