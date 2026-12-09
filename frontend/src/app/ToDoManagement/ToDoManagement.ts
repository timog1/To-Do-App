import {Component, inject, PLATFORM_ID, signal} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {CreateToDo} from './CreateToDo/CreateToDo';
import {ToDosAnzeige} from './ToDosAnzeige/ToDosAnzeige';
import {CreateTodoRequest} from '../todos/models/create-todo.request';
import {Todo} from '../todos/models/todo.model';
import {filter} from '../todos/list-operations/filter-todos';
import {TodosFacade} from '../todos/todos-facade.service';

@Component({
  selector: 'app-todo-management',
  standalone: true,
  imports: [CreateToDo, ToDosAnzeige],
  templateUrl: './ToDoManagement.html',
  styleUrl: './ToDoManagement.css',
})
export class ToDoManagement {
  todos = signal<Todo[]>([]);
  private readonly platformId = inject(PLATFORM_ID);
  private loadRequestId = 0;

  constructor(private readonly todosFacade: TodosFacade) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadTodos();
    }
  }

  createTodo = (todo: CreateTodoRequest): void => {
    this.todosFacade.postToDos(todo).subscribe({
      next: () => this.loadTodos(),
      error: err => console.error('Todo error:', err)
    });
  };

  updateTodo = (todo: Todo): void => {
    const {id, ...update} = todo;
    this.todosFacade.putToDo(id, update).subscribe({
      next: () => this.loadTodos(),
      error: err => console.error('Todo error:', err)
    });
  };

  deleteTodo = (todo: Todo): void => {
    this.todosFacade.deleteToDo(todo.id).subscribe({
      next: () => this.loadTodos(),
      error: err => console.error('Todo error:', err)
    });
  };

  private loadTodos(): void {
    const requestId = ++this.loadRequestId;
    this.todosFacade.getToDos().subscribe({
      next: todos => {
        if (requestId === this.loadRequestId) {
          this.todos.set(filter(todos, {sort: 'id'}));
        }
      },
      error: err => console.error('Todo error:', err)
    });
  }
}