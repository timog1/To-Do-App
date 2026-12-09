import {Todo} from '../../../../src/app/todos/models/todo.model';
import {replaceTodo} from '../../../../src/app/todos/list-operations/replace-todo';

describe('replaceTodo', () => {
  it('returns a new list with the matching todo replaced', () => {
    const original: Todo[] = [
      {id: 1, title: 'First'},
      {id: 2, title: 'Old title'}
    ];
    const updated: Todo = {id: 2, title: 'New title'};

    const result = replaceTodo(original, updated);

    expect(result).toEqual([original[0], updated]);
    expect(result).not.toBe(original);
    expect(original[1].title).toBe('Old title');
  });
});