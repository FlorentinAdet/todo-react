import { describe, it, expect } from 'vitest';
import type { Todo } from '../types/todo';
import { applyFiltersAndSort, filterTodos, sortTodos } from '../utils/todoUtils';
import type { FilterState } from '../hooks/useTodos';

const mockTodos: Todo[] = [
  {
    id: '1',
    title: 'Buy groceries',
    priority: 'high',
    status: 'pending',
    type: 'task',
    tags: ['shopping'],
    recurrence: 'oneOff',
    recurrenceDetails: null,
    meetingDetails: null,
  },
  {
    id: '2',
    title: 'Team meeting',
    priority: 'medium',
    status: 'pending',
    type: 'meeting',
    tags: ['work'],
    recurrence: 'oneOff',
    recurrenceDetails: null,
    meetingDetails: {
      location: 'Room A',
      attendees: ['alice@example.com'],
    },
  },
  {
    id: '3',
    title: 'Fix bug #123',
    priority: 'high',
    status: 'completed',
    type: 'task',
    tags: ['bug'],
    recurrence: 'oneOff',
    recurrenceDetails: null,
    meetingDetails: null,
  },
];

const emptyFilters: FilterState = {
  searchQuery: '',
  priorities: [],
  types: [],
  statuses: [],
};

describe('todoUtils - filtering', () => {
  it('filters by search query', () => {
    const filtered = filterTodos(mockTodos, { ...emptyFilters, searchQuery: 'meeting' });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].id).toBe('2');
  });

  it('filters by multi-select priority and status', () => {
    const filtered = filterTodos(mockTodos, {
      ...emptyFilters,
      priorities: ['high'],
      statuses: ['pending'],
    });
    expect(filtered).toHaveLength(1);
    expect(filtered[0].id).toBe('1');
  });
});

describe('todoUtils - sorting', () => {
  it('sorts pending before completed', () => {
    const sorted = sortTodos(mockTodos);
    expect(sorted[0].status).toBe('pending');
    expect(sorted[1].status).toBe('pending');
    expect(sorted[2].status).toBe('completed');
  });
});

describe('todoUtils - combined', () => {
  it('applies filters and sorting', () => {
    const result = applyFiltersAndSort(mockTodos, {
      ...emptyFilters,
      priorities: ['high', 'medium'],
    });
    expect(result).toHaveLength(3);
    expect(result[0].status).toBe('pending');
  });
});
