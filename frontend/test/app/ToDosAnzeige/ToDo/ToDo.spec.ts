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

  it('updates the todo from the reactive form when saved', async () => {
    await TestBed.configureTestingModule({
      imports: [ToDo],
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDo);
    const todo: Todo = { id: 1, title: 'Example', description: 'Original description' };
    fixture.componentRef.setInput('todo', todo);
    fixture.componentRef.setInput('updateTodo', () => undefined);
    fixture.componentRef.setInput('deleteToDo', () => undefined);
    fixture.detectChanges();

    let updatedTodo: Todo | undefined;
    fixture.componentInstance.updateTodo = updated => updatedTodo = updated;

    const buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    const inputs = fixture.nativeElement.querySelectorAll('input[type="text"]') as NodeListOf<HTMLInputElement>;
    expect(inputs[0].value).toBe('Example');
    expect(inputs[0].disabled).toBe(true);

    buttons[1].click();
    fixture.detectChanges();

    expect(inputs[0].value).toBe('Example');
    expect(inputs[1].value).toBe('Original description');
    expect(inputs[0].disabled).toBe(false);

    inputs[0].value = 'Updated title';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = 'Updated description';
    inputs[1].dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(updatedTodo).toBeUndefined();
    expect(todo.title).toBe('Example');

    buttons[1].click();
    expect(updatedTodo).toEqual({
      ...todo,
      title: 'Updated title',
      description: 'Updated description',
    });
    expect(inputs[0].disabled).toBe(true);
  });
});