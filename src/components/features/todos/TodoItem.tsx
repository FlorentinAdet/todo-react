import type { Todo } from '../../../types/todo';

interface Props {
  todo: Todo;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ todo, onComplete, onDelete }: Props) => {
  const typeIcon = todo.type === 'meeting' ? '📅' : '📝';

  return (
    <div
      className={`bg-white rounded-lg shadow-sm px-3 py-2 border-l-4 transition-all hover:shadow ${
        todo.priority === 'high'
          ? 'border-l-red-500'
          : todo.priority === 'medium'
          ? 'border-l-orange-500'
          : 'border-l-yellow-500'
      } ${todo.status === 'completed' ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-center gap-2 overflow-x-auto">
        <span className="text-base" aria-hidden="true">{typeIcon}</span>
        <h3
          className={`min-w-[180px] truncate text-sm font-semibold ${
            todo.status === 'completed'
              ? 'line-through text-gray-400'
              : 'text-gray-900'
          }`}
          title={todo.title}
        >
          {todo.title}
        </h3>

       

        {todo.recurrence === 'periodic' && todo.recurrenceDetails && (
          <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-800">
            {todo.recurrenceDetails.frequency}
          </span>
        )}

        {todo.type === 'meeting' && todo.meetingDetails?.location && (
          <span
            className="px-2 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800"
            title={`Lieu: ${todo.meetingDetails.location}`}
          >
            Lieu: {todo.meetingDetails.location}
          </span>
        )}

        {todo.type === 'meeting' &&
          todo.meetingDetails?.attendees?.map((attendee) => (
            <span
              key={`${todo.id}-${attendee}`}
              className="px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800"
              title={`Participant: ${attendee}`}
            >
              @{attendee}
            </span>
          ))}

        {todo.tags.map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded">
            {tag}
          </span>
        ))}

        <div className="ml-auto flex gap-1">
          {todo.status === 'pending' && (
            <button
              type="button"
              onClick={() => onComplete(todo.id)}
              title="Marquer comme complétée"
              className="px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs font-medium"
            >
              OK
            </button>
          )}
          <button
            type="button"
            onClick={() => onDelete(todo.id)}
            title="Supprimer"
            className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium"
          >
            X
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
