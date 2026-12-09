import {Todo} from '../models/todo.model';

export function filterByDone(todos: Todo[], done: boolean): Todo[] {
  return todos.filter(todo => todo.done === done);
}