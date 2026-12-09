import {Todo} from '../models/todo.model';
import {filterByDone} from './filter-by-done';
import {sortTodos} from './sort-todos';

export interface TodoFilterOptions {
  done?: boolean;
  sort?: 'id';
}

export function filter(todos: Todo[], options: TodoFilterOptions = {}): Todo[] {
  let result = options.done === undefined ? [...todos] : filterByDone(todos, options.done);

  if (options.sort === 'id') {
    result = sortTodos(result);
  }

  return result;
}