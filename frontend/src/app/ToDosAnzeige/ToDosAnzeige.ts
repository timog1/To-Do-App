import {Component, inject, PLATFORM_ID} from '@angular/core';
import {AsyncPipe, isPlatformBrowser, JsonPipe} from '@angular/common';
import {ToDo} from './ToDo/ToDo';
import {TodosFacade} from '../todos/todos-facade.service';
import {Todo} from '../todos/models/todo.model';
import {Observable, of} from 'rxjs';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [ToDo, AsyncPipe],
  templateUrl: './ToDosAnzeige.html',
})


export class ToDosAnzeige {
  toDos$: Observable<Todo[]>;
  private platformId = inject(PLATFORM_ID);

  constructor(private todosFacade: TodosFacade) {
   this.toDos$ = isPlatformBrowser(this.platformId) ? this.updateToDos() : of([]);
  }
  updateToDos(){
    return this.todosFacade.getToDos();
  }
  updateToDo = (todo: Todo): void => {
    const { id, ...update } = todo;
    this.todosFacade.putToDo(id, update).subscribe({
      next: () => this.toDos$ = this.updateToDos(),
      error: err => console.error('Todo error:', err)
    });



  };
  deleteToDo = (todo: Todo): void => {
    console.log(todo.id)
    this.todosFacade.deleteToDo(todo.id).subscribe({
      next: data => this.toDos$ = this.updateToDos(),
      error: err => console.error('Todo error:', err)
    });

  };

}
