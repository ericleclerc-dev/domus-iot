import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface ErrorStateProps {
  onRetry: () => void;
  title?: string;
  message?: string;
}

export function ErrorState({
  onRetry,
  title = 'Perte de signal',
  message = 'Impossible de joindre le serveur local.',
}: ErrorStateProps) {
  return (
    <div className="bg-background flex min-h-screen items-center justify-center p-6 font-sans">
      <div className="bg-surface border-text-muted/10 rounded-card w-full max-w-md border p-8 text-center shadow-2xl">
        <ExclamationTriangleIcon className="text-primary mx-auto mb-6 h-12 w-12" />
        <h2 className="text-text-main mb-2 text-2xl font-light">{title}</h2>
        <p className="text-text-muted mb-8 font-light">{message}</p>
        <button
          onClick={onRetry}
          className="bg-text-main text-background w-full rounded-2xl py-4 font-medium transition-opacity hover:opacity-80"
        >
          Relancer la connexion
        </button>
      </div>
    </div>
  );
}
