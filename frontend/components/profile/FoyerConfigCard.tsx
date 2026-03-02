import { useState } from 'react';
import {
  HomeIcon,
  KeyIcon,
  DocumentDuplicateIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { Foyer } from '@/types/types';

interface FoyerConfigCardProps {
  foyer: Foyer;
  isAdmin: boolean;
}

export function FoyerConfigCard({ foyer, isAdmin }: FoyerConfigCardProps) {
  const [copiedToken, setCopiedToken] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(true);
    setTimeout(() => setCopiedToken(false), 2000);
  };

  return (
    <div className="bg-surface/80 border-text-muted/10 mb-6 rounded-3xl border p-8 backdrop-blur-xl">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-text-muted/10 rounded-xl p-3">
            <HomeIcon className="text-text-main h-6 w-6" />
          </div>
          <div>
            <h3 className="text-text-main text-lg font-medium">
              Foyer : {foyer.name}
            </h3>
            <p className="text-text-muted text-sm">
              Gérez les paramètres de votre domicile
            </p>
          </div>
        </div>
      </div>

      {isAdmin ? (
        <div>
          <label className="text-text-muted mb-2 flex items-center gap-2 text-xs font-medium tracking-wider uppercase">
            <KeyIcon className="h-4 w-4" /> Hardware Token (ESP32)
          </label>
          <div className="flex gap-2">
            <div className="bg-background border-text-muted/10 text-text-muted flex-1 overflow-hidden rounded-xl border px-4 py-3 font-mono text-sm text-ellipsis whitespace-nowrap">
              {foyer.hardware_token}
            </div>
            <button
              onClick={() => copyToClipboard(foyer.hardware_token)}
              className="bg-text-main text-background flex shrink-0 items-center justify-center rounded-xl px-4 transition-all hover:opacity-80"
              title="Copier le token"
            >
              {copiedToken ? (
                <CheckIcon className="h-5 w-5 text-green-500" />
              ) : (
                <DocumentDuplicateIcon className="h-5 w-5" />
              )}
            </button>
          </div>
          <p className="text-text-muted/70 mt-2 text-xs">
            Ne partagez ce jeton qu&apos;avec vos propres appareils.
          </p>
        </div>
      ) : (
        <div className="bg-background/50 border-text-muted/5 rounded-xl border p-4">
          <p className="text-text-muted text-sm">
            Seul un administrateur peut voir le jeton de configuration matériel
            de ce foyer.
          </p>
        </div>
      )}
    </div>
  );
}
