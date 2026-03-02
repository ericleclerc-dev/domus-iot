import React, { useState } from 'react';
import {
  SparklesIcon,
  ArrowPathIcon,
  AdjustmentsHorizontalIcon,
} from '@heroicons/react/24/outline';

export function SystemActions() {
  const [activeAction, setActiveAction] = useState<string | null>(null);

  return (
    <div className="rounded-card flex flex-col justify-between bg-zinc-900 p-8 text-zinc-50 shadow-xl md:col-span-6 lg:col-span-4">
      <div className="mb-8 flex items-center justify-between">
        <span className="font-medium text-zinc-400">Actions système</span>
        <SparklesIcon className="h-5 w-5 text-amber-200" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setActiveAction(activeAction === 'vmc' ? null : 'vmc')}
          className={`rounded-2xl p-4 text-left transition-all duration-300 ${activeAction === 'vmc' ? 'bg-zinc-50 text-zinc-900' : 'bg-zinc-50/10 hover:bg-zinc-50/20'}`}
        >
          <ArrowPathIcon className="mb-3 h-6 w-6" />
          <span className="block text-sm font-medium">Forcer VMC</span>
        </button>
        <button
          onClick={() =>
            setActiveAction(activeAction === 'thermostat' ? null : 'thermostat')
          }
          className={`rounded-2xl p-4 text-left transition-all duration-300 ${activeAction === 'thermostat' ? 'bg-zinc-50 text-zinc-900' : 'bg-zinc-50/10 hover:bg-zinc-50/20'}`}
        >
          <AdjustmentsHorizontalIcon className="mb-3 h-6 w-6" />
          <span className="block text-sm font-medium">Mode Éco</span>
        </button>
      </div>
    </div>
  );
}
