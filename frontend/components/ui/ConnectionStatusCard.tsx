import { ServerStackIcon } from '@heroicons/react/24/outline';

interface ConnectionStatusCardProps {
  lastUpdate?: string;
  isOnline?: boolean;
}

export function ConnectionStatusCard({
  lastUpdate,
  isOnline = true,
}: ConnectionStatusCardProps) {
  return (
    <div className="bg-surface rounded-card border-text-muted/10 flex flex-col justify-between border p-6 shadow-[0_8px_30px_rgb(0,0,0,0.02)] md:col-span-6 lg:col-span-4">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500/10 p-2.5">
            <ServerStackIcon className="h-6 w-6 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-text-main text-lg font-medium">
              Système Central
            </h3>
            <p className="text-text-muted text-sm">ESP32 & Serveur Local</p>
          </div>
        </div>

        {isOnline && (
          <span className="relative mt-2 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500"></span>
          </span>
        )}
      </div>

      <div className="bg-background border-text-muted/5 mt-auto rounded-xl border p-4">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-text-muted text-xs font-medium tracking-wider uppercase">
            Dernier relevé
          </span>
          <span
            className={`text-xs font-semibold ${isOnline ? 'text-emerald-500' : 'text-red-500'}`}
          >
            {isOnline ? 'En ligne' : 'Hors ligne'}
          </span>
        </div>
        <p className="text-text-main text-sm font-medium">
          {lastUpdate ? lastUpdate : 'Synchronisation...'}
        </p>
      </div>
    </div>
  );
}
