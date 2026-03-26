import axios from 'axios';
import type { Todo, CreateTodoInput } from '../types/todo';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

if (!import.meta.env.VITE_API_URL && import.meta.env.MODE === 'production') {
  console.warn('⚠️ VITE_API_URL not set, using fallback. This may cause API failures in production.');
}

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET /todos/ - Récupère toutes les tâches
export const getTodos = async (): Promise<Todo[]> => {
  try {
    const response = await apiClient.get<Todo[]>('/todos');
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches:', error);
    throw error;
  }
};

// POST /todos/ - Crée une nouvelle tâche
export const createTodo = async (todoData: CreateTodoInput): Promise<Todo> => {
  try {
    const response = await apiClient.post<Todo>('/todos', todoData);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la création de la tâche:', error);
    throw error;
  }
};

// PUT /todos/:id/complete/ - Marque une tâche comme terminée
export const completeTodo = async (id: string): Promise<Todo> => {
  try {
    const response = await apiClient.put<Todo>(`/todos/${id}/complete`);
    return response.data;
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la tâche:', error);
    throw error;
  }
};

// DELETE /todos/:id/ - Supprime une tâche
export const deleteTodo = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/todos/${id}`);
  } catch (error) {
    console.error('Erreur lors de la suppression de la tâche:', error);
    throw error;
  }
};
