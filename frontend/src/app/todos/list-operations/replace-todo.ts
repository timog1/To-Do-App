import {Todo} from '../models/todo.model';

export function replaceTodo(todos: Todo[], updatedTodo: Todo): Todo[] {
  const exists = todos.some(todo => todo.id === updatedTodo.id);

  return exists
    ? todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo)
    : [...todos, updatedTodo];
}