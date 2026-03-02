import {
  LightBulbIcon,
  MoonIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

interface EffectsCardProps {
  isOn: boolean;
  currentMode: 'solid' | 'breathe' | 'temp_sync';
  onSelectMode: (mode: 'solid' | 'breathe' | 'temp_sync') => void;
}

export function EffectsCard({
  isOn,
  currentMode,
  onSelectMode,
}: EffectsCardProps) {
  return (
    <div className="rounded-card flex flex-col justify-between bg-zinc-900 p-8 text-zinc-50 shadow-xl md:col-span-6 lg:col-span-4">
      <div className="mb-8 flex items-center justify-between">
        <span className="font-medium text-zinc-400">Effets dynamiques</span>
        <SparklesIcon className="h-5 w-5 text-amber-200" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Mode Fixe */}
        <button
          disabled={!isOn}
          onClick={() => onSelectMode('solid')}
          className={`rounded-2xl p-4 text-left transition-all duration-300 ${!isOn && 'opacity-50'} ${
            currentMode === 'solid'
              ? 'bg-zinc-50 text-zinc-900'
              : 'bg-zinc-50/10 hover:bg-zinc-50/20'
          }`}
        >
          <LightBulbIcon className="mb-3 h-6 w-6" />
          <span className="block text-sm font-medium">Fixe</span>
        </button>

        <button
          disabled={!isOn}
          onClick={() => onSelectMode('breathe')}
          className={`rounded-2xl p-4 text-left transition-all duration-300 ${!isOn && 'opacity-50'} ${
            currentMode === 'breathe'
              ? 'bg-zinc-50 text-zinc-900'
              : 'bg-zinc-50/10 hover:bg-zinc-50/20'
          }`}
        >
          <MoonIcon className="mb-3 h-6 w-6" />
          <span className="block text-sm font-medium">Respiration</span>
        </button>

        <button
          disabled={!isOn}
          onClick={() => onSelectMode('temp_sync')}
          className={`col-span-2 flex items-center justify-between rounded-2xl p-4 text-left transition-all duration-300 ${!isOn && 'opacity-50'} ${
            currentMode === 'temp_sync'
              ? 'border-none bg-gradient-to-r from-blue-500 to-orange-500 text-white'
              : 'bg-zinc-50/10 hover:bg-zinc-50/20'
          }`}
        >
          <div>
            <span className="block text-sm font-medium">Thermostat Visuel</span>
            <span className="mt-1 block text-xs opacity-70">
              La couleur s&apos;adapte à la température
            </span>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 backdrop-blur-sm">
            <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
          </div>
        </button>
      </div>
    </div>
  );
}
