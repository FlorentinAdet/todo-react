import TodoList from './components/features/todos/TodoList';
import TodoForm from './components/features/forms/TodoForm';
import { useState } from 'react';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [refreshSignal, setRefreshSignal] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📋</span>
            <h1 className="text-4xl font-bold text-gray-900">Gestionnaire de Tâches</h1>
          </div>
          <p className="text-blue-600 mt-2">Organisez vos tâches et réunions avec facilité</p>
          <button
            onClick={() => setIsFormOpen(true)}
            aria-haspopup="dialog"
            aria-controls="todo-form-dialog"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition"
          >
            + Ajouter une tâche
          </button>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-12">
        <TodoList refreshSignal={refreshSignal} />
      </main>

      <TodoForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onCreated={() => {
          setIsFormOpen(false);
          setRefreshSignal((current) => current + 1);
        }}
        />
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-gray-600 text-sm">
          <p>© 2026 Gestionnaire de Tâches</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
