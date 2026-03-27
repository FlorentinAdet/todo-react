import { useCallback, useEffect, useRef, useState } from 'react';
import { createTodo } from '../../../services/api';
import type {
  Priority,
  TodoType,
  RecurrenceType,
  Frequency,
} from '../../../types/todo';
import { buildCreateTodoPayload } from '../../../utils/todoFormUtils';
import { FormInput, FormSelect, Button } from '../../ui/forms';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

const TodoForm = ({ isOpen, onClose, onCreated }: Props) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const previousFocusedElementRef = useRef<HTMLElement | null>(null);

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [type, setType] = useState<TodoType>('task');
  const [recurrence, setRecurrence] = useState<RecurrenceType>('oneOff');
  const [frequency, setFrequency] = useState<Frequency>('weekly');
  const [location, setLocation] = useState('');
  const [attendees, setAttendees] = useState<string[]>([]);
  const [attendeeInput, setAttendeeInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const resetForm = useCallback(() => {
    setTitle('');
    setPriority('medium');
    setType('task');
    setRecurrence('oneOff');
    setFrequency('weekly');
    setLocation('');
    setAttendees([]);
    setAttendeeInput('');
    setTags([]);
    setTagInput('');
    setError(null);
  }, []);

  const closeModal = useCallback(() => {
    if (isSubmitting) {
      return;
    }
    resetForm();
    onClose();
  }, [isSubmitting, onClose, resetForm]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusedElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      firstInputRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusedElementRef.current?.focus();
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const addTag = (rawTag: string) => {
    const cleanedTag = rawTag.trim();
    if (!cleanedTag || tags.includes(cleanedTag)) {
      return;
    }
    setTags((current) => [...current, cleanedTag]);
  };

  const removeTag = (tag: string) => {
    setTags((current) => current.filter((item) => item !== tag));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      addTag(tagInput);
      setTagInput('');
      return;
    }

    if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const addAttendee = (rawAttendee: string) => {
    const cleanedAttendee = rawAttendee.trim();
    if (!cleanedAttendee || attendees.includes(cleanedAttendee)) {
      return;
    }
    setAttendees((current) => [...current, cleanedAttendee]);
  };

  const removeAttendee = (attendee: string) => {
    setAttendees((current) => current.filter((item) => item !== attendee));
  };

  const handleAttendeeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      addAttendee(attendeeInput);
      setAttendeeInput('');
      return;
    }

    if (e.key === 'Backspace' && !attendeeInput && attendees.length > 0) {
      removeAttendee(attendees[attendees.length - 1]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Le titre est obligatoire.');
      return;
    }

    if (type === 'meeting' && !location.trim()) {
      setError('Le lieu est obligatoire pour une réunion.');
      return;
    }

    try {
      setIsSubmitting(true);

      const cleanedAttendeeInput = attendeeInput.trim();
      const effectiveAttendees = cleanedAttendeeInput
        ? Array.from(new Set([...attendees, cleanedAttendeeInput]))
        : attendees;

      const payload = buildCreateTodoPayload({
        title,
        priority,
        type,
        recurrence,
        frequency,
        location,
        attendees: effectiveAttendees.join(', '),
        tags,
        tagInput,
      });

      await createTodo(payload);
      resetForm();
      onCreated?.();
      onClose();
    } catch {
      setError("Impossible d'ajouter la tâche.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={closeModal}
    >
      <div
        id="todo-form-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="todo-form-title"
        className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="mb-5 flex items-center justify-between">
          <h2 id="todo-form-title" className="text-xl font-bold text-slate-900">Ajouter une tâche</h2>
          <button
            onClick={closeModal}
            className="rounded-md px-3 py-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            type="button"
            aria-label="Fermer la fenêtre"
          >
            ✕
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            ref={firstInputRef}
            label="Titre"
            value={title}
            onChange={setTitle}
            placeholder="Ex: Préparer la réunion client"
            required
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <FormSelect
              label="Priorité"
              value={priority}
              onChange={setPriority}
              options={[
                { value: 'low', label: 'Faible' },
                { value: 'medium', label: 'Moyenne' },
                { value: 'high', label: 'Haute' },
              ]}
            />

            <FormSelect
              label="Type"
              value={type}
              onChange={setType}
              options={[
                { value: 'task', label: 'Tâche' },
                { value: 'meeting', label: 'Réunion' },
              ]}
            />

            <FormSelect
              label="Récurrence"
              value={recurrence}
              onChange={setRecurrence}
              options={[
                { value: 'oneOff', label: 'Ponctuelle' },
                { value: 'periodic', label: 'Périodique' },
              ]}
            />
          </div>

          {recurrence === 'periodic' && (
            <FormSelect
              label="Fréquence"
              value={frequency}
              onChange={setFrequency}
              options={[
                { value: 'daily', label: 'Quotidienne' },
                { value: 'weekly', label: 'Hebdomadaire' },
                { value: 'monthly', label: 'Mensuelle' },
              ]}
            />
          )}

          {type === 'meeting' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <FormInput
                label="Lieu"
                value={location}
                onChange={setLocation}
                placeholder="Salle A / Meet"
              />
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Participants (ajout avec espace)
                </label>
                <div className="flex min-h-[44px] w-full flex-wrap items-center gap-2 rounded-lg border border-slate-300 px-2 py-2 focus-within:border-blue-500">
                  {attendees.map((attendee) => (
                    <span
                      key={attendee}
                      className="inline-flex items-center gap-1 rounded-md bg-slate-200 px-2 py-1 text-xs font-medium text-slate-700"
                    >
                      {attendee}
                      <button
                        type="button"
                        onClick={() => removeAttendee(attendee)}
                        className="rounded px-1 text-slate-500 hover:bg-slate-300"
                        aria-label={`Retirer le participant ${attendee}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}

                  <input
                    value={attendeeInput}
                    onChange={(e) => setAttendeeInput(e.target.value)}
                    onKeyDown={handleAttendeeKeyDown}
                    onBlur={() => {
                      if (attendeeInput.trim()) {
                        addAttendee(attendeeInput);
                        setAttendeeInput('');
                      }
                    }}
                    className="min-w-[180px] flex-1 border-none px-1 py-1 outline-none"
                    placeholder="ex: alice"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Tags (ajout avec espace)
            </label>
            <div className="flex min-h-[44px] w-full flex-wrap items-center gap-2 rounded-lg border border-slate-300 px-2 py-2 focus-within:border-blue-500">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-200 px-2 py-1 text-xs font-medium text-slate-700"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="rounded px-1 text-slate-500 hover:bg-slate-300"
                    aria-label={`Retirer le tag ${tag}`}
                  >
                    ×
                  </button>
                </span>
              ))}

              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                onBlur={() => {
                  if (tagInput.trim()) {
                    addTag(tagInput);
                    setTagInput('');
                  }
                }}
                className="min-w-[180px] flex-1 border-none px-1 py-1 outline-none"
                placeholder="ex: urgent"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <Button
              variant="secondary"
              onClick={closeModal}
              disabled={isSubmitting}
            >
              Annuler
            </Button>
            <Button
              variant="primary"
              type="submit"
              isLoading={isSubmitting}
            >
              {isSubmitting ? 'Ajout...' : 'Ajouter'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TodoForm;