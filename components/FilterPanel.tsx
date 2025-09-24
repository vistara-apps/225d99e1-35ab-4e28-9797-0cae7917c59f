'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { type FilterOptions } from '../lib/types';
import { GENRES, MOODS, SAMPLE_TYPES, KEYS, TEMPO_RANGES } from '../lib/constants';
import { cn } from '../lib/utils';

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  variant?: 'collapsible' | 'fixed';
}

export function FilterPanel({ filters, onFilterChange, variant = 'collapsible' }: FilterPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    genre: true,
    mood: true,
    sampleType: true,
    tempo: false,
    key: false,
    price: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const updateFilter = (key: keyof FilterOptions, value: any) => {
    onFilterChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== undefined && value !== '');

  if (variant === 'collapsible' && isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        className="glass-effect rounded-lg p-4 w-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-200"
      >
        <Filter className="w-5 h-5 mr-2" />
        Show Filters
        {hasActiveFilters && (
          <span className="ml-2 bg-accent text-white text-xs px-2 py-1 rounded-full">
            Active
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="glass-effect rounded-lg p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white flex items-center">
          <Filter className="w-4 h-4 mr-2" />
          Filters
        </h3>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="text-xs text-white/60 hover:text-white underline"
            >
              Clear all
            </button>
          )}
          {variant === 'collapsible' && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="text-white/60 hover:text-white"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Genre Filter */}
      <FilterSection
        title="Genre"
        isExpanded={expandedSections.genre}
        onToggle={() => toggleSection('genre')}
      >
        <select
          value={filters.genre || ''}
          onChange={(e) => updateFilter('genre', e.target.value || undefined)}
          className="w-full input-field text-sm"
        >
          <option value="">All Genres</option>
          {GENRES.map(genre => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
      </FilterSection>

      {/* Mood Filter */}
      <FilterSection
        title="Mood"
        isExpanded={expandedSections.mood}
        onToggle={() => toggleSection('mood')}
      >
        <div className="grid grid-cols-2 gap-2">
          {MOODS.slice(0, 6).map(mood => (
            <button
              key={mood}
              onClick={() => updateFilter('mood', filters.mood === mood ? undefined : mood)}
              className={cn(
                'text-xs py-1 px-2 rounded-md border transition-colors duration-200',
                filters.mood === mood
                  ? 'bg-accent text-white border-accent'
                  : 'bg-white/10 text-white/80 border-white/20 hover:bg-white/20'
              )}
            >
              {mood}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Sample Type Filter */}
      <FilterSection
        title="Sample Type"
        isExpanded={expandedSections.sampleType}
        onToggle={() => toggleSection('sampleType')}
      >
        <div className="space-y-2">
          {SAMPLE_TYPES.map(type => (
            <label key={type} className="flex items-center space-x-2 text-sm text-white">
              <input
                type="radio"
                name="sampleType"
                value={type}
                checked={filters.sampleType === type}
                onChange={(e) => updateFilter('sampleType', e.target.checked ? type : undefined)}
                className="text-accent focus:ring-accent"
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Tempo Filter */}
      <FilterSection
        title="Tempo"
        isExpanded={expandedSections.tempo}
        onToggle={() => toggleSection('tempo')}
      >
        <div className="space-y-2">
          {Object.entries(TEMPO_RANGES).map(([label, range]) => (
            <label key={label} className="flex items-center space-x-2 text-sm text-white">
              <input
                type="radio"
                name="tempo"
                checked={filters.tempo?.[0] === range[0] && filters.tempo?.[1] === range[1]}
                onChange={(e) => updateFilter('tempo', e.target.checked ? range : undefined)}
                className="text-accent focus:ring-accent"
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Key Filter */}
      <FilterSection
        title="Key"
        isExpanded={expandedSections.key}
        onToggle={() => toggleSection('key')}
      >
        <div className="grid grid-cols-4 gap-1">
          {KEYS.map(key => (
            <button
              key={key}
              onClick={() => updateFilter('key', filters.key === key ? undefined : key)}
              className={cn(
                'text-xs py-1 px-2 rounded border transition-colors duration-200',
                filters.key === key
                  ? 'bg-accent text-white border-accent'
                  : 'bg-white/10 text-white/80 border-white/20 hover:bg-white/20'
              )}
            >
              {key}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range Filter */}
      <FilterSection
        title="Price Range"
        isExpanded={expandedSections.price}
        onToggle={() => toggleSection('price')}
      >
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.priceRange?.[0] || ''}
              onChange={(e) => {
                const min = e.target.value ? parseInt(e.target.value) : undefined;
                const max = filters.priceRange?.[1];
                updateFilter('priceRange', min !== undefined || max !== undefined ? [min || 0, max || 1000] : undefined);
              }}
              className="input-field text-sm w-full"
            />
            <span className="text-white/60">-</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.priceRange?.[1] || ''}
              onChange={(e) => {
                const max = e.target.value ? parseInt(e.target.value) : undefined;
                const min = filters.priceRange?.[0];
                updateFilter('priceRange', min !== undefined || max !== undefined ? [min || 0, max || 1000] : undefined);
              }}
              className="input-field text-sm w-full"
            />
          </div>
        </div>
      </FilterSection>
    </div>
  );
}

interface FilterSectionProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function FilterSection({ title, isExpanded, onToggle, children }: FilterSectionProps) {
  return (
    <div className="border-b border-white/10 pb-4 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left text-white font-medium mb-3 hover:text-white/80 transition-colors duration-200"
      >
        <span>{title}</span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </button>
      {isExpanded && (
        <div className="animate-slide-up">
          {children}
        </div>
      )}
    </div>
  );
}
