import { Routine } from '@/types/types';
import {
  ClockIcon,
  TrashIcon,
  FireIcon,
  CloudIcon,
} from '@heroicons/react/24/outline';

interface RoutineCardProps {
  routine: Routine;
  onToggle: (id: number, currentStatus: boolean) => void;
  onDelete: (id: number) => void;
}

export function RoutineCard({ routine, onToggle, onDelete }: RoutineCardProps) {
  const renderIcon = () => {
    switch (routine.trigger_type) {
      case 'time':
        return <ClockIcon className="h-6 w-6 text-blue-400" />;
      case 'temperature':
        return <FireIcon className="h-6 w-6 text-orange-400" />;
      case 'humidity':
        return <CloudIcon className="h-6 w-6 text-cyan-400" />;
      default:
        return <ClockIcon className="text-text-muted h-6 w-6" />;
    }
  };

  const getConditionText = () => {
    const symbols = { '<': 'Moins de', '>': 'Plus de', '=': 'Exactement' };
    const unit =
      routine.trigger_type === 'temperature'
        ? '°C'
        : routine.trigger_type === 'humidity'
          ? '%'
          : '';
    return `${symbols[routine.trigger_operator]} ${routine.trigger_value}${unit}`;
  };

  return (
    <div
      className={`rounded-card flex items-center justify-between border p-6 transition-all duration-300 ${
        routine.is_active
          ? 'bg-surface/80 border-text-muted/20 shadow-md'
          : 'bg-surface/30 border-text-muted/5 opacity-70'
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`rounded-2xl p-3 ${routine.is_active ? 'bg-background shadow-inner' : 'bg-transparent'}`}
        >
          {renderIcon()}
        </div>
        <div>
          <h3 className="text-text-main text-lg font-medium">{routine.name}</h3>
          <p className="text-text-muted text-sm">
            Si{' '}
            <span className="text-text-main font-semibold">
              {routine.trigger_type}
            </span>{' '}
            est {getConditionText()}
          </p>
          {routine.last_triggered_at && (
            <p className="text-text-muted/70 mt-1 text-xs">
              Dernier déclenchement :{' '}
              {new Date(routine.last_triggered_at).toLocaleTimeString()}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => onToggle(routine.id, routine.is_active)}
          className={`focus:ring-text-main focus:ring-offset-background relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none ${
            routine.is_active ? 'bg-text-main' : 'bg-text-muted/30'
          }`}
        >
          <span
            className={`bg-background inline-block h-4 w-4 transform rounded-full transition-transform ${
              routine.is_active ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>

        <button
          onClick={() => {
            if (
              window.confirm('Voulez-vous vraiment supprimer cette routine ?')
            )
              onDelete(routine.id);
          }}
          className="text-text-muted rounded-full p-2 transition-colors hover:bg-red-500/10 hover:text-red-500"
          title="Supprimer"
        >
          <TrashIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
