import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CreateTodoRequest } from './models/create-todo.request';
import { UpdateTodoRequest } from './models/update-todo.request';
import { Todo } from './models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  private readonly apiUrl = '/api/todos';

  constructor(private http: HttpClient) {}

  getToDos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.apiUrl);
  }

  postToDos(todo: CreateTodoRequest): Observable<Todo> {
    return this.http.post<Todo>(this.apiUrl, todo);
  }

  putToDo(id: number, todo: UpdateTodoRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, todo);
  }

  deleteToDo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}