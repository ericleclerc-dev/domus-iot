'use client';

import React, { useState } from 'react';
import { MapPinIcon } from '@heroicons/react/24/solid';
import {
  ArrowPathIcon,
  LightBulbIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import { useSensorData } from '@/hooks/useSensorData';
import { getComfortStatus } from '@/utils/comfort';

import { MetricCard } from '@/components/ui/MetricCard';
import { AnalyticsChart } from '@/components/ui/AnalyticsCharts';
import { ErrorState } from '@/components/ui/ErrorState';
import { QuickLinkCard } from '@/components/ui/QuickLinkCard';
import { ConnectionStatusCard } from '@/components/ui/ConnectionStatusCard';

export default function PremiumHomeDashboard() {
  const [timeRange, setTimeRange] = useState<'24h' | '7j'>('24h');
  const { data, history, status, refetch } = useSensorData(timeRange);

  const comfort = data
    ? getComfortStatus(data.temperature, data.humidity)
    : null;
  const isLoading = status === 'loading';

  if (status === 'error') {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <main className="bg-background selection:bg-text-muted/30 min-h-screen pb-12 font-sans transition-colors duration-300">
      <div className="mx-auto max-w-[1400px] px-4 pt-8 md:px-8 md:pt-12">
        <header className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-text-main text-4xl font-light tracking-tight md:text-5xl">
              Mon Foyer
            </h1>
          </div>
          <button
            onClick={refetch}
            disabled={isLoading}
            className="bg-surface border-text-muted/10 text-text-main hover:bg-surface/80 flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium shadow-sm transition-all disabled:opacity-50"
          >
            <ArrowPathIcon
              className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
            />
            Synchroniser
          </button>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-6 lg:grid-cols-12">
          <div className="md:col-span-3 lg:col-span-4">
            <MetricCard
              title="Température"
              value={
                data && !isNaN(data.temperature)
                  ? Number(data.temperature.toFixed(1))
                  : 0
              }
              unit="°C"
              trend={data?.trendTemp}
              isLoading={isLoading}
              colorClass="text-primary"
              footerText="En direct du DHT22"
            />
          </div>

          <div className="md:col-span-3 lg:col-span-4">
            <MetricCard
              title="Humidité de l'air"
              value={
                data && !isNaN(data.humidity) ? Math.round(data.humidity) : 0
              }
              unit="%"
              isLoading={isLoading}
              colorClass="text-secondary"
              footerText="Qualité de l'air"
              statusBadge={
                comfort && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${comfort.bg} ${comfort.color}`}
                  >
                    {comfort.label}
                  </span>
                )
              }
            />
          </div>

          <ConnectionStatusCard lastUpdate={data?.updated_at} />

          <div className="md:col-span-6 lg:col-span-8">
            <AnalyticsChart
              history={history}
              isLoading={isLoading}
              timeRange={timeRange}
              onTimeRangeChange={setTimeRange}
            />
          </div>

          <div className="flex flex-col gap-4 md:col-span-6 md:gap-6 lg:col-span-4">
            <QuickLinkCard
              href="/lighting"
              title="Éclairage"
              description="Gérer les couleurs"
              icon={<LightBulbIcon />}
            />
            <QuickLinkCard
              href="/routines"
              title="Automatisations"
              description="Routines actives"
              icon={<SparklesIcon />}
              iconBgClass="bg-primary/10 group-hover:bg-primary/20"
              iconColorClass="text-primary"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
