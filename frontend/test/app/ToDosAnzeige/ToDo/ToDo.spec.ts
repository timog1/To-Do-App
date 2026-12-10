import { TestBed } from '@angular/core/testing';
import { Todo } from '../../../../src/app/todos/models/todo.model';
import { ToDo } from '../../../../src/app/ToDoManagement/ToDosAnzeige/ToDo/ToDo';

describe('ToDo', () => {
  it('displays a long description in a multiline field', async () => {
    await TestBed.configureTestingModule({
      imports: [ToDo],
    }).compileComponents();

    const fixture = TestBed.createComponent(ToDo);
    const longDescription = 'A longer description that should be visible in full, including its ending.';
    fixture.componentRef.setInput('todo', {id: 1, title: 'Example', description: longDescription});
    fixture.componentRef.setInput('updateTodo', () => undefined);
    fixture.componentRef.setInput('deleteToDo', () => undefined);
    fixture.detectChanges();

    const description = fixture.nativeElement.querySelector('textarea#text') as HTMLTextAreaElement;
    expect(description).not.toBeNull();
    expect(description.value).toBe(longDescription);
    expect(description.rows).toBe(10);
    expect(description.maxLength).toBe(500);
  });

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
    const titleInput = fixture.nativeElement.querySelector('input#title') as HTMLInputElement;
    const description = fixture.nativeElement.querySelector('textarea#text') as HTMLTextAreaElement;
    expect(titleInput.value).toBe('Example');
    expect(titleInput.disabled).toBe(true);

    buttons[1].click();
    fixture.detectChanges();

    expect(titleInput.value).toBe('Example');
    expect(description.value).toBe('Original description');
    expect(titleInput.disabled).toBe(false);

    titleInput.value = 'Updated title';
    titleInput.dispatchEvent(new Event('input'));
    description.value = 'Updated description';
    description.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(updatedTodo).toBeUndefined();
    expect(todo.title).toBe('Example');

    buttons[1].click();
    expect(updatedTodo).toEqual({
      ...todo,
      title: 'Updated title',
      description: 'Updated description',
    });
    expect(titleInput.disabled).toBe(true);
  });
});