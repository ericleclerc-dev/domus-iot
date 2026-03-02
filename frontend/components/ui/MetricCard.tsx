import React from 'react';
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from '@heroicons/react/24/outline';

interface MetricCardProps {
  title: string;
  value?: number;
  unit: string;
  trend?: 'up' | 'down' | 'stable';
  isLoading: boolean;
  colorClass: string;
  statusBadge?: React.ReactNode;
  footerText: string;
}

export function MetricCard({
  title,
  value,
  unit,
  trend,
  isLoading,
  colorClass,
  statusBadge,
  footerText,
}: MetricCardProps) {
  return (
    <div className="bg-surface/80 rounded-card border-surface/50 group relative flex flex-col justify-between overflow-hidden border p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <span className="text-text-muted font-medium">{title}</span>
        <div className="flex items-center gap-2">
          {statusBadge}
          {trend === 'up' && (
            <ArrowTrendingUpIcon className={`h-5 w-5 ${colorClass}`} />
          )}
          {trend === 'down' && (
            <ArrowTrendingDownIcon className={`h-5 w-5 ${colorClass}`} />
          )}
        </div>
      </div>

      <div className="mt-12 mb-8">
        {isLoading || value === undefined ? (
          <div className="bg-text-muted/10 h-24 w-48 animate-pulse rounded-2xl" />
        ) : (
          <div className="animate-in fade-in flex items-start duration-500">
            <span className="text-text-main text-[6rem] leading-none font-light tracking-tighter">
              {value}
            </span>
            <span className="text-text-muted mt-2 text-3xl font-light">
              {unit}
            </span>
          </div>
        )}
      </div>

      <div className="border-text-muted/10 flex items-center justify-between border-t pt-6">
        <div className="text-sm">
          <span className="text-text-muted">{footerText}</span>
        </div>
      </div>
    </div>
  );
}
