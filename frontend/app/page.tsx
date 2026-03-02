'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  CpuChipIcon,
  ArrowRightIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';

export default function LandingPage() {
  const { token } = useAuth();

  return (
    <main className="bg-background text-text-main selection:bg-text-muted/30 flex min-h-screen flex-col font-sans">
      <header className="border-surface/50 flex items-center justify-between border-b px-6 py-6 md:px-12">
        <div className="flex items-center gap-3">
          <CpuChipIcon className="text-text-muted h-6 w-6" />
          <span className="text-text-main text-xs font-bold tracking-widest uppercase">
            Domus System
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/guide"
            className="text-text-muted hover:text-text-main hidden items-center gap-2 text-sm font-medium transition-colors md:flex"
          >
            <BookOpenIcon className="h-4 w-4" /> Centre d&apos;aide
          </Link>
          <Link
            href={token ? '/dashboard' : '/login'}
            className="text-text-muted hover:text-text-main text-sm font-medium transition-colors"
          >
            {token ? "Ouvrir l'application" : 'Espace Résident'}
          </Link>
        </div>
      </header>

      <div className="flex flex-1 flex-col md:flex-row">
        <div className="border-surface/50 flex flex-1 flex-col justify-center border-b p-8 md:border-r md:border-b-0 md:p-16 lg:p-24">
          <h1 className="text-text-main mb-8 text-5xl font-light tracking-tighter md:text-7xl">
            Contrôle <br /> absolu.
          </h1>
          <p className="text-text-muted mb-12 max-w-md text-base leading-relaxed">
            Une interface domotique locale conçue pour le matériel ESP32. Aucune
            dépendance cloud, aucune latence. Vos données restent chez vous,
            sécurisées par Laravel.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={token ? '/dashboard' : '/login'}
              className="bg-text-main text-background inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-medium transition-opacity hover:opacity-90"
            >
              {token ? 'Accéder au dashboard' : "Démarrer l'installation"}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/guide"
              className="border-surface/50 bg-surface/10 text-text-main hover:bg-surface/30 inline-flex items-center gap-3 rounded-full border px-8 py-4 text-sm font-medium transition-colors md:hidden"
            >
              Lire le manuel
            </Link>
          </div>
        </div>

        <div className="bg-surface/10 flex flex-1 flex-col justify-center gap-12 p-8 md:p-16 lg:p-24">
          <div className="border-surface/50 hover:border-text-muted/30 border-b pb-8 transition-colors">
            <span className="text-text-muted mb-3 block font-mono text-xs">
              01 / ARCHITECTURE
            </span>
            <h3 className="text-text-main mb-2 text-xl font-medium">
              100% Réseau Local
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              Le hub est hébergé sur votre propre serveur Laravel.
            </p>
          </div>
          <div className="border-surface/50 hover:border-text-muted/30 border-b pb-8 transition-colors">
            <span className="text-text-muted mb-3 block font-mono text-xs">
              02 / HARDWARE
            </span>
            <h3 className="text-text-main mb-2 text-xl font-medium">
              Éclairage & Capteurs
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              Gestion instantanée des rubans LED WS2812B et du DHT22.
            </p>
          </div>
          <div className="border-surface/50 hover:border-text-muted/30 border-b pb-8 transition-colors">
            <span className="text-text-muted mb-3 block font-mono text-xs">
              03 / LOGIC
            </span>
            <h3 className="text-text-main mb-2 text-xl font-medium">
              Moteur d&apos;Automatisations
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              Routines autonomes basées sur l&apos;environnement.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
