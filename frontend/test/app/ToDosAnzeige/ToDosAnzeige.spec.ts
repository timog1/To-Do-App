import {TestBed} from '@angular/core/testing';
import {Todo} from '../../../src/app/todos/models/todo.model';
import {ToDosAnzeige} from '../../../src/app/ToDoManagement/ToDosAnzeige/ToDosAnzeige';

describe('ToDosAnzeige', () => {
  it('renders todos and emits update and delete events', async () => {
    await TestBed.configureTestingModule({
      imports: [ToDosAnzeige],
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDosAnzeige);
    const todo: Todo = {id: 1, title: 'Example', done: false};
    fixture.componentRef.setInput('todos', [todo]);
    fixture.detectChanges();
    const updatedTodos: Todo[] = [];
    const deletedTodos: Todo[] = [];
    fixture.componentInstance.updateTodo.subscribe(updated => updatedTodos.push(updated));
    fixture.componentInstance.deleteTodo.subscribe(deleted => deletedTodos.push(deleted));

    const checkbox = fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));
    (fixture.nativeElement.querySelector('.redButton') as HTMLButtonElement).click();

    expect(updatedTodos).toEqual([{...todo, done: true}]);
    expect(deletedTodos).toEqual([todo]);
  });
});