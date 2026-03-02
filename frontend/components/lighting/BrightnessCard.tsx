import { SunIcon } from '@heroicons/react/24/outline';

interface BrightnessCardProps {
  isOn: boolean;
  brightness: number;
  displayBrightness: number;
  colorHex: string;
  onChange: (val: number) => void;
  onRelease: () => void;
}

export function BrightnessCard({
  isOn,
  displayBrightness,
  colorHex,
  onChange,
  onRelease,
}: BrightnessCardProps) {
  const brightnessPercent = Math.round((displayBrightness / 255) * 100);

  return (
    <div className="rounded-card border-surface/50 bg-surface/80 relative overflow-hidden border p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl md:col-span-3 lg:col-span-8">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-text-muted flex items-center gap-2 font-medium">
          <SunIcon className="h-5 w-5" /> Intensité
        </span>
        <span className="text-text-main text-2xl font-light">
          {brightnessPercent}%
        </span>
      </div>

      <div className="pt-4 pb-2">
        <input
          type="range"
          min="0"
          max="255"
          value={displayBrightness}
          disabled={!isOn}
          onChange={(e) => onChange(parseInt(e.target.value))}
          onMouseUp={onRelease}
          onTouchEnd={onRelease}
          className={`h-3 w-full appearance-none rounded-full transition-all duration-300 outline-none ${isOn ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
          style={{
            background: `linear-gradient(to right, ${colorHex} ${brightnessPercent}%, var(--text-muted) ${brightnessPercent}%)`,
          }}
        />
        <div className="text-text-muted mt-4 flex justify-between text-xs font-medium">
          <span>0%</span>
          <span>Astuce : 20% max recommandé en USB</span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}
