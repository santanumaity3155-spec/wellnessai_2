import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const filters = [
  { value: 'all', label: 'All', emoji: '📍' },
  { value: 'hospital', label: 'Hospitals', emoji: '🏥' },
  { value: 'pharmacy', label: 'Pharmacies', emoji: '💊' },
  { value: 'police', label: 'Police', emoji: '🚓' },
];

export default function MapFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((f) => (
        <Button
          key={f.value}
          variant={activeFilter === f.value ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(f.value)}
          className={cn("rounded-xl gap-1.5", activeFilter === f.value && "shadow-md")}
        >
          <span>{f.emoji}</span>
          {f.label}
        </Button>
      ))}
    </div>
  );
}