import React from 'react';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const typeConfig = {
  hospital: { emoji: '🏥', color: 'bg-destructive/10 text-destructive border-destructive/20' },
  pharmacy: { emoji: '💊', color: 'bg-primary/10 text-primary border-primary/20' },
  police: { emoji: '🚓', color: 'bg-chart-3/20 text-chart-3 border-chart-3/20' },
};

export default function PlaceCard({ place, onNavigate }) {
  const config = typeConfig[place.type] || typeConfig.hospital;

  return (
    <div className={cn("p-3 rounded-xl border bg-card hover:shadow-md transition-all duration-200", config.color)}>
      <div className="flex items-start gap-3">
        <div className="text-2xl">{config.emoji}</div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-foreground truncate">{place.name}</h4>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-muted-foreground" />
            <p className="text-xs text-muted-foreground truncate">{place.address || 'Address unavailable'}</p>
          </div>
          {place.distance && (
            <div className="flex items-center gap-1 mt-0.5">
              <Navigation className="w-3 h-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">{place.distance}</p>
            </div>
          )}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onNavigate(place)}
          className="rounded-lg shrink-0 text-xs"
        >
          Directions
        </Button>
      </div>
    </div>
  );
}