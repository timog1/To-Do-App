import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TodosFacade } from './todos/todos-facade.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Todo } from './todos/models/todo.model';
import { CreateTodoRequest } from './todos/models/create-todo.request';
import {ToDosAnzeige} from './ToDosAnzeige/ToDosAnzeige';
import {CreateToDo} from './CreateToDo/CreateToDo';

@Component({
  selector: 'app-clicker',
  standalone: true,
  imports: [ReactiveFormsModule, ToDosAnzeige, CreateToDo],
  templateUrl: './app.component.html',
})


export class AppComponent  {
  toDos: Todo[] = []
  counter  = 0;

  private platformId = inject(PLATFORM_ID);

  constructor(private todosFacade: TodosFacade) {}




  loadToDos(){
    this.todosFacade.getToDos().subscribe({

      next: data => this.toDos = data,
      error: err => console.error('Todos error:', err)
    });
  }

}
