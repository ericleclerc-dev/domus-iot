import {
  ComputerDesktopIcon,
  SunIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';

interface ThemeSelectorProps {
  theme: string | undefined;
  setTheme: (theme: string) => void;
}

export function ThemeSelector({ theme, setTheme }: ThemeSelectorProps) {
  return (
    <section>
      <h2 className="text-text-main mb-4 flex items-center gap-2 text-lg font-medium">
        <SunIcon className="text-text-muted h-5 w-5" /> Apparence
      </h2>
      <div className="border-surface/50 bg-surface/80 rounded-3xl border p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl">
        <p className="text-text-muted mb-6 text-sm">
          Choisissez le thème de l&apos;interface ou synchronisez-le avec votre
          système.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <button
            onClick={() => setTheme('system')}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-6 transition-all ${
              theme === 'system'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-surface bg-background text-text-muted hover:border-text-muted/20 hover:text-text-main'
            }`}
          >
            <ComputerDesktopIcon className="h-8 w-8" />
            <span className="font-medium">Système</span>
          </button>

          <button
            onClick={() => setTheme('light')}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-6 transition-all ${
              theme === 'light'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-surface bg-background text-text-muted hover:border-text-muted/20 hover:text-text-main'
            }`}
          >
            <SunIcon className="h-8 w-8" />
            <span className="font-medium">Clair</span>
          </button>

          <button
            onClick={() => setTheme('dark')}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-6 transition-all ${
              theme === 'dark'
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-surface bg-background text-text-muted hover:border-text-muted/20 hover:text-text-main'
            }`}
          >
            <MoonIcon className="h-8 w-8" />
            <span className="font-medium">Sombre</span>
          </button>
        </div>
      </div>
    </section>
  );
}
