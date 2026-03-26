import type { Todo } from '../types/todo';
import type { FilterState } from '../hooks/useTodos';

export const filterTodos = (todos: Todo[], filters: FilterState): Todo[] => {
  return todos.filter((todo) => {
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      if (!todo.title.toLowerCase().includes(query)) {
        return false;
      }
    }

    if (filters.priorities.length > 0 && !filters.priorities.includes(todo.priority)) {
      return false;
    }

    if (filters.types.length > 0 && !filters.types.includes(todo.type)) {
      return false;
    }

    if (filters.statuses.length > 0 && !filters.statuses.includes(todo.status)) {
      return false;
    }

    return true;
  });
};

export const sortTodos = (todos: Todo[]): Todo[] => {
  return [...todos].sort((a, b) => {
    if (a.status === 'pending' && b.status === 'completed') return -1;
    if (a.status === 'completed' && b.status === 'pending') return 1;
    return 0;
  });
};

export const applyFiltersAndSort = (todos: Todo[], filters: FilterState): Todo[] => {
  return sortTodos(filterTodos(todos, filters));
};
