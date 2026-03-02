'use client';

import React, { useState } from 'react';
import { MapPinIcon } from '@heroicons/react/24/solid';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { useLedState } from '@/hooks/useLedState';

import { PowerCard } from '@/components/lighting/PowerCard';
import { BrightnessCard } from '@/components/lighting/BrightnessCard';
import { ColorPaletteCard } from '@/components/lighting/ColorPaletteCard';
import { EffectsCard } from '@/components/lighting/EffectsCard';

export default function LightingDashboard() {
  const { ledState, isUpdating, updateLedState, status, refetch } =
    useLedState();

  const [localBrightness, setLocalBrightness] = useState<number | null>(null);

  if (status === 'loading' && !ledState) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <SparklesIcon className="text-text-muted/30 h-10 w-10 animate-pulse" />
      </div>
    );
  }

  const safeState = ledState || {
    is_on: false,
    brightness: 0,
    color_hex: '#FFFFFF',
    mode: 'solid',
  };

  const displayBrightness =
    localBrightness !== null ? localBrightness : safeState.brightness;

  return (
    <main className="bg-background selection:bg-text-muted/30 relative min-h-screen overflow-hidden pb-12 font-sans transition-colors duration-300">
      <div
        className="pointer-events-none absolute top-0 left-0 h-[60vh] w-full opacity-20 blur-[120px] transition-all duration-1000 ease-in-out"
        style={{
          background: safeState.is_on
            ? `radial-gradient(circle at 50% 0%, ${safeState.color_hex} 0%, transparent 70%)`
            : 'none',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-8 md:px-8 md:pt-12">
        <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="text-text-muted mb-2 flex items-center gap-2 text-sm font-medium tracking-wide uppercase">
              <MapPinIcon className="h-4 w-4" /> Espace de vie
            </div>
            <h1 className="text-text-main text-4xl font-light tracking-tight md:text-5xl">
              Éclairage Ambiant
            </h1>
          </div>
          <button
            onClick={refetch}
            className="border-surface bg-surface text-text-main flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium shadow-sm"
          >
            <div
              className={`h-2 w-2 rounded-full ${safeState.is_on ? 'bg-green-500' : 'bg-red-500'}`}
            />{' '}
            Bandeau WS2812B
          </button>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6 lg:grid-cols-12">
          <PowerCard
            isOn={safeState.is_on}
            isUpdating={isUpdating}
            colorHex={safeState.color_hex}
            brightnessPercent={Math.round((displayBrightness / 255) * 100)}
            onToggle={() => updateLedState({ is_on: !safeState.is_on })}
          />

          <BrightnessCard
            isOn={safeState.is_on}
            brightness={safeState.brightness}
            displayBrightness={displayBrightness}
            colorHex={safeState.color_hex}
            onChange={setLocalBrightness}
            onRelease={() => {
              if (localBrightness !== null) {
                updateLedState({ brightness: localBrightness });
                setLocalBrightness(null);
              }
            }}
          />

          <ColorPaletteCard
            isOn={safeState.is_on}
            currentColor={safeState.color_hex}
            onSelectColor={(hex) =>
              updateLedState({ color_hex: hex, mode: 'solid' })
            }
          />

          <EffectsCard
            isOn={safeState.is_on}
            currentMode={safeState.mode}
            onSelectMode={(mode) => updateLedState({ mode })}
          />
        </div>
      </div>
    </main>
  );
}
