import { useState } from 'react';
import type { Priority, TodoType, Status } from '../../../types/todo';
import type { FilterState } from '../../../hooks/useTodos';
import FilterToggleButton from './FilterToggleButton';

interface Props {
  onFilterChange: (filters: FilterState) => void;
}

const TodoFilters = ({ onFilterChange }: Props) => {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    priorities: [],
    types: [],
    statuses: [],
  });

  const handleSearchChange = (query: string) => {
    const newFilters = { ...filters, searchQuery: query };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const toggleValue = <T extends string>(values: T[], value: T) => {
    if (values.includes(value)) {
      return values.filter((v) => v !== value);
    }
    return [...values, value];
  };

  const handlePriorityToggle = (priority: Priority) => {
    const newFilters = {
      ...filters,
      priorities: toggleValue(filters.priorities, priority),
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleTypeToggle = (type: TodoType) => {
    const newFilters = {
      ...filters,
      types: toggleValue(filters.types, type),
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleStatusToggle = (status: Status) => {
    const newFilters = {
      ...filters,
      statuses: toggleValue(filters.statuses, status),
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters: FilterState = {
      searchQuery: '',
      priorities: [],
      types: [],
      statuses: [],
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const isFilterActive =
    filters.searchQuery ||
    filters.priorities.length > 0 ||
    filters.types.length > 0 ||
    filters.statuses.length > 0;

  return (
    <div className="rounded-lg bg-white p-6 shadow-md border border-gray-200 space-y-4">
      {/* Barre de recherche */}
      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700">
          🔍 Rechercher
        </label>
        <input
          type="text"
          placeholder="Rechercher par titre..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-900 placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Filtres multi-selection avec boutons */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Priorité:</span>
          <FilterToggleButton
            label="Faible"
            active={filters.priorities.includes('low')}
            onClick={() => handlePriorityToggle('low')}
          />
          <FilterToggleButton
            label="Moyenne"
            active={filters.priorities.includes('medium')}
            onClick={() => handlePriorityToggle('medium')}
          />
          <FilterToggleButton
            label="Haute"
            active={filters.priorities.includes('high')}
            onClick={() => handlePriorityToggle('high')}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Type:</span>
          <FilterToggleButton
            label="Tâche"
            active={filters.types.includes('task')}
            onClick={() => handleTypeToggle('task')}
          />
          <FilterToggleButton
            label="Réunion"
            active={filters.types.includes('meeting')}
            onClick={() => handleTypeToggle('meeting')}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Statut:</span>
          <FilterToggleButton
            label="En attente"
            active={filters.statuses.includes('pending')}
            onClick={() => handleStatusToggle('pending')}
          />
          <FilterToggleButton
            label="Complétée"
            active={filters.statuses.includes('completed')}
            onClick={() => handleStatusToggle('completed')}
          />
        </div>
      </div>

      {/* Bouton réinitialiser */}
      {isFilterActive && (
        <div className="flex justify-end">
          <button
            onClick={handleReset}
            className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 transition"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoFilters;
