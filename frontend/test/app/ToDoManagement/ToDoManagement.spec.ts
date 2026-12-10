import {PLATFORM_ID} from '@angular/core';
import {By} from '@angular/platform-browser';
import {TestBed} from '@angular/core/testing';
import {of, Subject, throwError} from 'rxjs';
import {CreateToDo} from '../../../src/app/ToDoManagement/CreateToDo/CreateToDo';
import {ToDoManagement} from '../../../src/app/ToDoManagement/ToDoManagement';
import {CreateTodoRequest} from '../../../src/app/todos/models/create-todo.request';
import {Todo} from '../../../src/app/todos/models/todo.model';
import {UpdateTodoRequest} from '../../../src/app/todos/models/update-todo.request';
import {TodosFacade} from '../../../src/app/todos/todos-facade.service';

describe('ToDoManagement', () => {
  it('displays the backend error message when creating a todo fails', async () => {
    const todosFacade = {
      getToDos: () => of([]),
      postToDos: () => throwError(() => ({error: {message: 'Create failed on backend'}})),
      putToDo: () => of(undefined),
      deleteToDo: () => of(undefined),
    };

    await TestBed.configureTestingModule({
      imports: [ToDoManagement],
      providers: [
        {provide: TodosFacade, useValue: todosFacade},
        {provide: PLATFORM_ID, useValue: 'browser'}
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDoManagement);
    fixture.detectChanges();
    fixture.componentInstance.createTodo({title: 'Example', description: 'Details'});
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-createToDo [role="alert"]')?.textContent).toContain('Create failed on backend');
    expect(fixture.nativeElement.querySelector('app-todos [role="alert"]')).toBeNull();
  });

  it('displays the backend error message for todo list actions', async () => {
    const todosFacade = {
      getToDos: () => of([{id: 1, title: 'Example'}]),
      postToDos: () => of({id: 2, title: 'Unused'}),
      putToDo: () => throwError(() => ({error: {message: 'Update failed on backend'}})),
      deleteToDo: () => of(undefined),
    };

    await TestBed.configureTestingModule({
      imports: [ToDoManagement],
      providers: [
        {provide: TodosFacade, useValue: todosFacade},
        {provide: PLATFORM_ID, useValue: 'browser'}
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDoManagement);
    fixture.detectChanges();
    fixture.componentInstance.updateTodo({id: 1, title: 'Example'});
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-todos [role="alert"]')?.textContent).toContain('Update failed on backend');
    expect(fixture.nativeElement.querySelector('app-createToDo [role="alert"]')).toBeNull();
  });

  it('rerenders the list when refreshed todos arrive asynchronously', async () => {
    const refreshedTodos = new Subject<Todo[]>();
    let getTodosCalls = 0;
    const todosFacade = {
      getToDos: () => {
        getTodosCalls++;
        return getTodosCalls === 1 ? of([{id: 1, title: 'Before update', done: false}]) : refreshedTodos.asObservable();
      },
      postToDos: () => of({id: 2, title: 'Unused'}),
      putToDo: () => of(undefined),
      deleteToDo: () => of(undefined),
    };

    await TestBed.configureTestingModule({
      imports: [ToDoManagement],
      providers: [
        {provide: TodosFacade, useValue: todosFacade},
        {provide: PLATFORM_ID, useValue: 'browser'}
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDoManagement);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    expect((fixture.nativeElement.querySelector('app-todo input#title') as HTMLInputElement).value).toBe('Before update');

    fixture.componentInstance.updateTodo({id: 1, title: 'After update', done: true});
    refreshedTodos.next([{id: 1, title: 'After update', done: true}]);
    await fixture.whenStable();

    expect((fixture.nativeElement.querySelector('app-todo input#title') as HTMLInputElement).value).toBe('After update');
    expect(fixture.nativeElement.querySelector('app-todo article p')?.textContent).toContain('Erledigt');
  });

  it('reloads todos after create, update, and delete', async () => {
    let serverTodos: Todo[] = [{id: 1, title: 'Existing', done: false}];
    let getTodosCalls = 0;
    const todosFacade = {
      getToDos: () => {
        getTodosCalls++;
        return of([...serverTodos]);
      },
      postToDos: (todo: CreateTodoRequest) => {
        const createdTodo = {id: 2, ...todo};
        serverTodos = [...serverTodos, createdTodo];
        return of(createdTodo);
      },
      putToDo: (id: number, update: UpdateTodoRequest) => {
        serverTodos = serverTodos.map(todo => todo.id === id ? {...todo, ...update} : todo);
        return of(undefined);
      },
      deleteToDo: (id: number) => {
        serverTodos = serverTodos.filter(todo => todo.id !== id);
        return of(undefined);
      },
    };

    await TestBed.configureTestingModule({
      imports: [ToDoManagement],
      providers: [
        {provide: TodosFacade, useValue: todosFacade},
        {provide: PLATFORM_ID, useValue: 'browser'}
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDoManagement);
    fixture.detectChanges();
    expect(getTodosCalls).toBe(1);

    const createComponent = fixture.debugElement.query(By.directive(CreateToDo)).componentInstance as CreateToDo;
    const createRequest = {title: 'New todo', description: 'Details'};
    createComponent.createTodo.emit(createRequest);
    expect(getTodosCalls).toBe(2);
    expect(fixture.componentInstance.todos()).toEqual([
      {id: 1, title: 'Existing', done: false},
      {id: 2, ...createRequest}
    ]);

    const checkbox = fixture.nativeElement.querySelector('app-todo input[type="checkbox"]') as HTMLInputElement;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    expect(getTodosCalls).toBe(3);
    expect(fixture.componentInstance.todos()[0]).toEqual({id: 1, title: 'Existing', done: true});

    (fixture.nativeElement.querySelector('app-todo .redButton') as HTMLButtonElement).click();
    expect(getTodosCalls).toBe(4);
    expect(fixture.componentInstance.todos()).toEqual([{id: 2, ...createRequest}]);
  });
});