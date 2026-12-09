import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { UpdateTodoRequest } from '../../../src/app/todos/models/update-todo.request';
import { TodosService } from '../../../src/app/todos/todos.service';

describe('TodosService', () => {
  let service: TodosService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(TodosService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('updates a todo with PUT and keeps its id out of the request body', () => {
    const update: UpdateTodoRequest = {
      title: 'Updated title',
      description: 'Updated description',
      done: true
    };

    service.putToDo(7, update).subscribe();

    const request = httpTestingController.expectOne('/api/todos/7');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(update);
    expect(request.request.body.id).toBeUndefined();
    request.flush(null);
  });
});