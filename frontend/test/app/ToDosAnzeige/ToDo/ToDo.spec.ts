import { TestBed } from '@angular/core/testing';
import { Todo } from '../../../../src/app/todos/models/todo.model';
import { ToDo } from '../../../../src/app/ToDoManagement/ToDosAnzeige/ToDo/ToDo';

describe('ToDo', () => {
  it('calls updateTodo with the updated todo when the done checkbox changes', async () => {
    await TestBed.configureTestingModule({
      imports: [ToDo],
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDo);
    const todo: Todo = { id: 1, title: 'Example', done: false };
    fixture.componentRef.setInput('todo', todo);
    fixture.componentRef.setInput('updateTodo', () => undefined);
    fixture.componentRef.setInput('deleteToDo', () => undefined);
    fixture.detectChanges();

    let updatedTodo: Todo | undefined;
    fixture.componentInstance.updateTodo = todo => updatedTodo = todo;

    const checkbox = fixture.nativeElement.querySelector('input[type="checkbox"]') as HTMLInputElement;
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));

    expect(updatedTodo).toEqual({ ...todo, done: true });
  });
});