import { useTodos } from '../../../hooks/useTodos';
import TodoFilters from '../filters/TodoFilters';
import TodoItem from './TodoItem';
import LoadingState from '../../ui/feedback/LoadingState';
import ErrorAlert from '../../ui/feedback/ErrorAlert';
import EmptyState from '../../ui/feedback/EmptyState';

interface Props {
  refreshSignal?: number;
}

const TodoList = ({ refreshSignal = 0 }: Props) => {
  const {
    todos,
    filteredAndSortedTodos: orderedTodos,
    loading,
    error,
    setFilters,
    handleCompleteTodo,
    handleDeleteTodo,
  } = useTodos(refreshSignal);

  if (loading) {
    return <LoadingState message="Chargement des tâches..." />;
  }

  if (error) {
    return <ErrorAlert message={error} />;
  }

  return (
      <div className="space-y-6">
        <TodoFilters onFilterChange={setFilters} />

        {orderedTodos.length === 0 ? (
          <EmptyState
            title={todos.length === 0 ? 'Aucune tâche trouvée' : 'Aucune tâche ne correspond aux filtres'}
            description={
              todos.length === 0
                ? 'Créez votre première tâche pour commencer!'
                : 'Modifiez vos filtres pour voir plus de tâches'
            }
          />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Mes tâches</h2>
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full">
                {orderedTodos.length} / {todos.length} {orderedTodos.length === 1 ? 'tâche' : 'tâches'}
              </span>
            </div>
        {orderedTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onComplete={handleCompleteTodo}
            onDelete={handleDeleteTodo}
          />
        ))}
          </>
        )}
    </div>
  );
};

export default TodoList;