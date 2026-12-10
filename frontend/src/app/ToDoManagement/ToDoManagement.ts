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
  createErrorMessage = signal<string | null>(null);
  todosErrorMessage = signal<string | null>(null);
  private readonly platformId = inject(PLATFORM_ID);
  private loadRequestId = 0;

  constructor(private readonly todosFacade: TodosFacade) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadTodos();
    }
  }

  createTodo = (todo: CreateTodoRequest): void => {
    this.createErrorMessage.set(null);
    this.todosFacade.postToDos(todo).subscribe({
      next: () => this.loadTodos(),
      error: err => this.createErrorMessage.set(this.getBackendErrorMessage(err))
    });
  };

  updateTodo = (todo: Todo): void => {
    this.todosErrorMessage.set(null);
    const {id, ...update} = todo;
    this.todosFacade.putToDo(id, update).subscribe({
      next: () => this.loadTodos(),
      error: err => this.todosErrorMessage.set(this.getBackendErrorMessage(err))
    });
  };

  deleteTodo = (todo: Todo): void => {
    this.todosErrorMessage.set(null);
    this.todosFacade.deleteToDo(todo.id).subscribe({
      next: () => this.loadTodos(),
      error: err => this.todosErrorMessage.set(this.getBackendErrorMessage(err))
    });
  };

  private loadTodos(): void {
    const requestId = ++this.loadRequestId;
    this.todosErrorMessage.set(null);
    this.todosFacade.getToDos().subscribe({
      next: todos => {
        if (requestId === this.loadRequestId) {
          this.todos.set(filter(todos, {sort: 'id'}));
        }
      },
      error: err => {
        if (requestId === this.loadRequestId) {
          this.todosErrorMessage.set(this.getBackendErrorMessage(err));
        }
      }
    });
  }

  private getBackendErrorMessage(error: unknown): string {
    const response = typeof error === 'object' && error !== null ? error as Record<string, unknown> : null;
    const payload = response && 'error' in response ? response['error'] : error;
    const body = typeof payload === 'object' && payload !== null ? payload as Record<string, unknown> : null;
    const message = body?.['message'] ?? body?.['errorMessage'];

    if (typeof payload === 'string' && payload.trim()) {
      return payload;
    }
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
    if (Array.isArray(message) && message.every(item => typeof item === 'string')) {
      return message.join(', ');
    }
    if (response && typeof response['message'] === 'string' && response['message'].trim()) {
      return response['message'];
    }
    return 'Ein unbekannter Fehler ist aufgetreten.';
  }
}