import {Todo} from '../../../../src/app/todos/models/todo.model';
import {filter} from '../../../../src/app/todos/list-operations/filter-todos';

describe('filter', () => {
  const todos: Todo[] = [
    {id: 3, title: 'Open', done: false},
    {id: 2, title: 'Done', done: true},
    {id: 1, title: 'Another open', done: false}
  ];

  it('returns all todos when no options are selected', () => {
    expect(filter(todos)).toEqual(todos);
  });

  it('filters by completion state', () => {
    expect(filter(todos, {done: true})).toEqual([todos[1]]);
  });

  it('sorts by id when the sort option is selected', () => {
    expect(filter(todos, {sort: 'id'}).map(todo => todo.id)).toEqual([1, 2, 3]);
  });

  it('composes filtering and sorting options', () => {
    expect(filter(todos, {done: false, sort: 'id'}).map(todo => todo.id)).toEqual([1, 3]);
  });
});