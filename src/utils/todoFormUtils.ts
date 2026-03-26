import type {
  CreateTodoInput,
  Frequency,
  Priority,
  RecurrenceType,
  TodoType,
} from '../types/todo';

export const parseAttendees = (attendees: string): string[] => {
  return attendees
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

export const mergeUniqueTags = (tags: string[], tagInput: string): string[] => {
  const inputTag = tagInput.trim();
  const merged = inputTag ? [...tags, inputTag] : tags;
  return Array.from(new Set(merged));
};

interface BuildPayloadParams {
  title: string;
  priority: Priority;
  type: TodoType;
  recurrence: RecurrenceType;
  frequency: Frequency;
  location: string;
  attendees: string;
  tags: string[];
  tagInput: string;
}

export const buildCreateTodoPayload = ({
  title,
  priority,
  type,
  recurrence,
  frequency,
  location,
  attendees,
  tags,
  tagInput,
}: BuildPayloadParams): CreateTodoInput => {
  return {
    title: title.trim(),
    priority,
    status: 'pending',
    type,
    tags: mergeUniqueTags(tags, tagInput),
    recurrence,
    recurrenceDetails: recurrence === 'periodic' ? { frequency } : null,
    meetingDetails:
      type === 'meeting'
        ? {
            location: location.trim(),
            attendees: parseAttendees(attendees),
          }
        : null,
  };
};
