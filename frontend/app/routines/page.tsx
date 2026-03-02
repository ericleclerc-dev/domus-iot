'use client';

import React, { useState } from 'react';
import { SparklesIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useRoutines } from '@/hooks/useRoutines';

import { RoutineCard } from '@/components/routines/RoutineCard';
import { RoutineForm } from '@/components/routines/RoutineForm';

export default function RoutinesManager() {
  const { routines, isLoading, toggleRoutine, deleteRoutine, saveRoutine } =
    useRoutines();
  const [isFormOpen, setIsFormOpen] = useState(false);

  if (isLoading && routines.length === 0) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <SparklesIcon className="text-text-muted/30 h-10 w-10 animate-pulse" />
      </div>
    );
  }

  return (
    <main className="bg-background selection:bg-text-muted/30 min-h-screen pb-12 font-sans">
      <div className="mx-auto max-w-[1000px] px-4 pt-8 md:px-8 md:pt-12">
        <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-text-main text-4xl font-light tracking-tight md:text-5xl">
              Automatisations
            </h1>
            <p className="text-text-muted mt-2">
              Le Foyer réagit à son environnement.
            </p>
          </div>

          {!isFormOpen && (
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-text-main text-background flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium shadow-md transition-transform hover:scale-105"
            >
              <PlusIcon className="h-5 w-5" />
              Nouvelle Routine
            </button>
          )}
        </header>

        {isFormOpen && (
          <div className="animate-in fade-in slide-in-from-top-4 mb-8">
            <RoutineForm
              onSave={saveRoutine}
              onCancel={() => setIsFormOpen(false)}
            />
          </div>
        )}

        <div className="flex flex-col gap-4">
          {routines.length === 0 && !isFormOpen ? (
            <div className="rounded-card border-text-muted/10 bg-surface/50 border py-16 text-center">
              <SparklesIcon className="text-text-muted/50 mx-auto mb-4 h-12 w-12" />
              <h3 className="text-text-main text-lg font-medium">
                Aucune automatisation
              </h3>
              <p className="text-text-muted mt-1">
                Créez votre première règle pour rendre le foyer intelligent.
              </p>
            </div>
          ) : (
            routines.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                onToggle={toggleRoutine}
                onDelete={deleteRoutine}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}
