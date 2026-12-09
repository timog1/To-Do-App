import {Todo} from '../../../../src/app/todos/models/todo.model';
import {sortTodos} from '../../../../src/app/todos/list-operations/sort-todos';

describe('sortTodos', () => {
  it('sorts by id ascending without mutating the input list', () => {
    const todos: Todo[] = [
      {id: 3, title: 'Third'},
      {id: 1, title: 'First'},
      {id: 2, title: 'Second'}
    ];

    const result = sortTodos(todos);

    expect(result.map(todo => todo.id)).toEqual([1, 2, 3]);
    expect(todos.map(todo => todo.id)).toEqual([3, 1, 2]);
  });
});