import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CreateTodoRequest } from './models/create-todo.request';
import { UpdateTodoRequest } from './models/update-todo.request';
import { Todo } from './models/todo.model';
import { TodosService } from './todos.service';

@Injectable({
  providedIn: 'root'
})
export class TodosFacade {
  constructor(private todosService: TodosService) {}

  getToDos(): Observable<Todo[]> {
    return this.todosService.getToDos();
  }

  postToDos(todo: CreateTodoRequest): Observable<Todo> {
    return this.todosService.postToDos(todo);
  }

  putToDo(id: number, todo: UpdateTodoRequest): Observable<void> {
    return this.todosService.putToDo(id, todo);
  }

  deleteToDo(id: number): Observable<void> {
    return this.todosService.deleteToDo(id);
  }
}