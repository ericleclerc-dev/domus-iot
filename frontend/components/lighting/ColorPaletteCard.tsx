import { SwatchIcon } from '@heroicons/react/24/outline';

const COLOR_PRESETS = [
  { name: 'Blanc Chaud', hex: '#FDB813', twClass: 'bg-[#FDB813]' },
  { name: 'Blanc Froid', hex: '#E2F1FF', twClass: 'bg-[#E2F1FF]' },
  { name: 'Néon Violet', hex: '#B026FF', twClass: 'bg-[#B026FF]' },
  { name: 'Océan', hex: '#00D2FF', twClass: 'bg-[#00D2FF]' },
  { name: 'Ambre', hex: '#FF4E00', twClass: 'bg-[#FF4E00]' },
];

interface ColorPaletteCardProps {
  isOn: boolean;
  currentColor: string;
  onSelectColor: (hex: string) => void;
}

export function ColorPaletteCard({
  isOn,
  currentColor,
  onSelectColor,
}: ColorPaletteCardProps) {
  return (
    <div className="rounded-card border-surface/50 bg-surface/80 relative overflow-hidden border p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl md:col-span-6 lg:col-span-4">
      <div className="mb-6 flex items-center gap-2">
        <SwatchIcon className="text-text-muted h-5 w-5" />
        <span className="text-text-muted font-medium">
          Palette d&apos;ambiance
        </span>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        {COLOR_PRESETS.map((preset) => (
          <button
            key={preset.name}
            disabled={!isOn}
            onClick={() => onSelectColor(preset.hex)}
            className={`relative h-12 w-12 rounded-full transition-transform duration-300 focus:outline-none ${!isOn && 'cursor-not-allowed opacity-30'}`}
          >
            <div
              className={`absolute inset-0 rounded-full ${preset.twClass} shadow-inner`}
            />
            {currentColor.toUpperCase() === preset.hex.toUpperCase() && (
              <div
                className="absolute -inset-2 rounded-full border-2 opacity-50 transition-all duration-300"
                style={{ borderColor: preset.hex }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
