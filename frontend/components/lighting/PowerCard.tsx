import { PowerIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface PowerCardProps {
  isOn: boolean;
  isUpdating: boolean;
  colorHex: string;
  brightnessPercent: number;
  onToggle: () => void;
}

export function PowerCard({
  isOn,
  isUpdating,
  colorHex,
  brightnessPercent,
  onToggle,
}: PowerCardProps) {
  const glowStyle = isOn
    ? {
        boxShadow: `0 0 80px -20px ${colorHex}40, inset 0 0 20px ${colorHex}10`,
      }
    : {};

  return (
    <div
      className="group rounded-card border-surface/50 bg-surface/80 relative flex flex-col justify-between overflow-hidden border p-8 backdrop-blur-xl transition-all duration-700 md:col-span-3 lg:col-span-4 lg:row-span-2"
      style={glowStyle}
    >
      <div className="flex items-start justify-between">
        <span className="text-text-muted font-medium">
          Alimentation globale
        </span>
        {isUpdating && (
          <SparklesIcon className="text-text-muted h-5 w-5 animate-pulse" />
        )}
      </div>

      <div className="mt-12 mb-12 flex justify-center">
        <button
          onClick={onToggle}
          className={`focus:ring-text-muted/20 flex h-32 w-32 items-center justify-center rounded-full transition-all duration-500 focus:ring-4 focus:outline-none ${
            isOn
              ? 'bg-text-main text-background scale-105 shadow-xl'
              : 'border-text-muted/20 bg-surface text-text-muted hover:border-text-muted/40 border-2'
          }`}
        >
          <PowerIcon className="h-12 w-12" />
        </button>
      </div>

      <div className="text-center">
        <h2 className="text-text-main mb-1 text-2xl font-light">
          {isOn ? 'Allumé' : 'Éteint'}
        </h2>
        <p className="text-text-muted text-sm">
          {isOn
            ? `Consommation : ~${Math.round(20 * (brightnessPercent / 100) * 0.06)}W`
            : 'Mode veille (ESP actif)'}
        </p>
      </div>
    </div>
  );
}
