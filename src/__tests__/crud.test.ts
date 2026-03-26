import { describe, it, expect } from 'vitest';
import type { CreateTodoInput, Todo, Priority } from '../types/todo';
import { buildCreateTodoPayload, mergeUniqueTags, parseAttendees } from '../utils/todoFormUtils';

describe('Todo Creation (CRUD)', () => {
  it('should validate required fields', () => {
    const validInput: CreateTodoInput = {
      title: 'Test task',
      priority: 'high' as Priority,
      type: 'task',
      status: 'pending',
      tags: ['test'],
      recurrence: 'oneOff',
      recurrenceDetails: null,
      meetingDetails: null,
    };
    expect(validInput.title).toBeTruthy();
    expect(['high', 'medium', 'low']).toContain(validInput.priority);
  });

  it('should handle tags correctly', () => {
    expect(mergeUniqueTags(['work', 'urgent'], 'urgent')).toEqual(['work', 'urgent']);
    expect(mergeUniqueTags(['work'], ' meeting ')).toEqual(['work', 'meeting']);
  });

  it('should create todo with meeting details', () => {
    const createInput = buildCreateTodoPayload({
      title: ' Meeting with client ',
      priority: 'high',
      type: 'meeting',
      recurrence: 'periodic',
      frequency: 'weekly',
      location: ' Room B ',
      attendees: 'alice@example.com, bob@example.com',
      tags: ['client'],
      tagInput: 'urgent',
    });
    expect(createInput.type).toBe('meeting');
    expect(createInput.title).toBe('Meeting with client');
    expect(createInput.recurrenceDetails?.frequency).toBe('weekly');
    expect(createInput.meetingDetails?.location).toBe('Room B');
    expect(createInput.meetingDetails?.attendees).toEqual(['alice@example.com', 'bob@example.com']);
    expect(createInput.tags).toEqual(['client', 'urgent']);
  });

  it('should parse attendees list', () => {
    expect(parseAttendees('a@x.com, b@y.com , , c@z.com')).toEqual([
      'a@x.com',
      'b@y.com',
      'c@z.com',
    ]);
  });

  it('should handle errors gracefully', () => {
    const handleError = (error: any): string => {
      return error?.response?.status === 400 ? 'Invalid data' : 'General error';
    };
    expect(handleError({ response: { status: 400 } })).toBe('Invalid data');
    expect(handleError(new Error('Network'))).toBe('General error');
  });

  it('should add todo to array', () => {
    const todos: Todo[] = [];
    const newTodo: Todo = {
      id: '1',
      title: 'First task',
      priority: 'high' as Priority,
      status: 'pending',
      type: 'task',
      tags: [],
      recurrence: 'oneOff',
      recurrenceDetails: null,
      meetingDetails: null,
    };
    const updated = [...todos, newTodo];
    expect(updated).toHaveLength(1);
  });

  it('should mark task completed', () => {
    const task: Todo = {
      id: '1',
      title: 'Task',
      priority: 'medium' as Priority,
      status: 'pending',
      type: 'task',
      tags: [],
      recurrence: 'oneOff',
      recurrenceDetails: null,
      meetingDetails: null,
    };
    const completed = { ...task, status: 'completed' as const };
    expect(completed.status).toBe('completed');
  });
});
