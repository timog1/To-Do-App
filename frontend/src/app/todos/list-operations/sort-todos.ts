import {Todo} from '../models/todo.model';

export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((first, second) => first.id - second.id);
}