import {Component, EventEmitter, Input, Output} from '@angular/core';
import {Todo} from '../../../todos/models/todo.model';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  styleUrl: './ToDo.css',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './ToDo.html',
})


export class ToDo {
  @Input({required: true}) todo!: Todo;
  @Input({required: true}) updateTodo!: (todo: Todo) => void;
  @Input({required: true}) deleteToDo!: (id: Todo) => void;


  onDoneChange(event: Event): void {
    this.updateTodo(({...this.todo, done: (event.target as HTMLInputElement).checked}))
  }
}
