'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

import { ThemeSelector } from '@/components/settings/ThemeSelector';
import { PreferencesOptions } from '@/components/settings/PreferencesOptions';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <main className="bg-background selection:bg-text-muted/30 relative min-h-screen overflow-hidden pb-12 font-sans transition-colors duration-300">
      <div className="relative z-10 mx-auto max-w-[1000px] px-4 pt-8 md:px-8 md:pt-12">
        <header className="mb-12">
          <Link
            href="/"
            className="text-text-muted hover:text-text-main mb-6 inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Retour au Dashboard
          </Link>
          <h1 className="text-text-main text-4xl font-light tracking-tight md:text-5xl">
            Paramètres
          </h1>
          <p className="text-text-muted mt-3 max-w-xl">
            Gérez l&apos;apparence de votre interface et la configuration de
            votre système.
          </p>
        </header>

        <div className="space-y-8">
          <ThemeSelector theme={theme} setTheme={setTheme} />
          <PreferencesOptions />
        </div>
      </div>
    </main>
  );
}
