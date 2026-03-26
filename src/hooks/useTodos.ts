import { useEffect, useState } from 'react';
import type { Todo, Priority, TodoType, Status } from '../types/todo';
import { getTodos, completeTodo, deleteTodo } from '../services/api';
import { applyFiltersAndSort } from '../utils/todoUtils';

export interface FilterState {
  searchQuery: string;
  priorities: Priority[];
  types: TodoType[];
  statuses: Status[];
}

export interface UseTodosReturn {
  todos: Todo[];
  filteredAndSortedTodos: Todo[];
  loading: boolean;
  error: string | null;
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  handleCompleteTodo: (id: string) => Promise<void>;
  handleDeleteTodo: (id: string) => Promise<void>;
}

/**
 * Hook personnalisé pour gérer la logique métier des tâches
 * Encapsule : fetch, filtrage, tri, mutations (complete/delete)
 * 
 * @param refreshSignal - Signal pour refaire un fetch (incrémenté après création)
 * @returns Objet avec state, filtres, et handlers
 */
export const useTodos = (refreshSignal: number = 0): UseTodosReturn => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    priorities: [],
    types: [],
    statuses: [],
  });

  // ========== FETCH ==========
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTodos();
        setTodos(data);
      } catch (err) {
        setError('Impossible de charger les tâches. Assurez-vous que Mockoon est lancé.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodos();
  }, [refreshSignal]);

  // ========== MUTATIONS ==========
  const handleCompleteTodo = async (id: string) => {
    try {
      setError(null);
      const updatedTodo = await completeTodo(id);
      setTodos((current) =>
        current.map((todo) => (todo.id === id ? updatedTodo : todo))
      );
    } catch (err) {
      setError('Erreur lors de la mise à jour de la tâche');
      console.error(err);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      setError(null);
      await deleteTodo(id);
      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch (err) {
      setError('Erreur lors de la suppression de la tâche');
      console.error(err);
    }
  };

  const filteredAndSortedTodos = applyFiltersAndSort(todos, filters);

  return {
    todos,
    filteredAndSortedTodos,
    loading,
    error,
    filters,
    setFilters,
    handleCompleteTodo,
    handleDeleteTodo,
  };
};
