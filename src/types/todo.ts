// Types enum 
export type Priority = 'low' | 'medium' | 'high';
export type Status = 'pending' | 'completed';
export type TodoType = 'task' | 'meeting';
export type RecurrenceType = 'oneOff' | 'periodic';
export type Frequency = 'daily' | 'weekly' | 'monthly';

// Types pour les détails optionnels
export interface RecurrenceDetails {
  frequency: Frequency;
}

export interface MeetingDetails {
  location: string;
  attendees: string[];
}

// Type principal pour une tâche
export interface Todo {
  id: string;                              // UUID
  title: string;
  priority: Priority;
  status: Status;
  type: TodoType;
  tags: string[];
  recurrence: RecurrenceType;
  recurrenceDetails: RecurrenceDetails | null;  
  meetingDetails: MeetingDetails | null;        
}

// Types pour les formulaires
export type CreateTodoInput = Omit<Todo, 'id'>;  
export type UpdateTodoInput = Partial<Todo>;     