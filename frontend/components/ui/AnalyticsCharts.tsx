import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { HistoryPoint } from '@/types/types';

interface AnalyticsChartProps {
  history: HistoryPoint[];
  isLoading: boolean;
  timeRange: '24h' | '7j';
  onTimeRangeChange: (range: '24h' | '7j') => void;
}

export function AnalyticsChart({
  history,
  isLoading,
  timeRange,
  onTimeRangeChange,
}: AnalyticsChartProps) {
  const colorTemp = '#3b82f6';
  const colorHum = '#10b981';

  return (
    <div className="bg-surface/80 rounded-card border-surface/50 flex flex-col border p-8 shadow-[0_8px_30px_rgb(0,0,0,0.02)] backdrop-blur-xl md:col-span-6 lg:col-span-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h3 className="text-text-main font-medium">
          Évolution de l&apos;environnement
        </h3>
        <div className="bg-text-muted/10 flex w-fit rounded-full p-1">
          <button
            onClick={() => onTimeRangeChange('24h')}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${timeRange === '24h' ? 'bg-surface text-text-main shadow-sm' : 'text-text-muted hover:text-text-main'}`}
          >
            Dernières 24h
          </button>
          <button
            onClick={() => onTimeRangeChange('7j')}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${timeRange === '7j' ? 'bg-surface text-text-main shadow-sm' : 'text-text-muted hover:text-text-main'}`}
          >
            7 Jours
          </button>
        </div>
      </div>

      <div className="relative h-[300px] w-full">
        {isLoading ? (
          <div className="bg-text-muted/5 absolute inset-0 flex h-full w-full animate-pulse items-center justify-center rounded-2xl">
            <span className="text-text-muted/50 text-sm font-medium">
              Chargement des relevés...
            </span>
          </div>
        ) : history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={history}
              margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colorTemp} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={colorTemp} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="humGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={colorHum} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={colorHum} stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="4 4"
                vertical={false}
                stroke="#888888"
                opacity={0.15}
              />

              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#888888', fontSize: 12, fontWeight: 500 }}
                dy={15}
                minTickGap={30}
              />

              <YAxis yAxisId="left" hide domain={['auto', 'auto']} />
              <YAxis
                yAxisId="right"
                orientation="right"
                hide
                domain={['auto', 'auto']}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  backgroundColor: 'var(--surface, #ffffff)',
                  boxShadow: '0 20px 40px -10px rgba(0,0,0,0.15)',
                }}
                labelStyle={{
                  color: '#888888',
                  marginBottom: '8px',
                  fontWeight: 600,
                }}
                itemStyle={{ fontWeight: 500, padding: '2px 0' }}
                cursor={{
                  stroke: '#888888',
                  strokeWidth: 1,
                  strokeDasharray: '4 4',
                  opacity: 0.4,
                }}
              />

              <ReferenceLine
                yAxisId="left"
                y={20}
                stroke={colorTemp}
                strokeDasharray="3 3"
                opacity={0.3}
              />

              <Area
                yAxisId="left"
                animationDuration={800}
                type="monotone"
                dataKey="temperature"
                name="Température (°C)"
                stroke={colorTemp}
                strokeWidth={3}
                fill="url(#tempGradient)"
              />
              <Area
                yAxisId="right"
                animationDuration={800}
                type="monotone"
                dataKey="humidity"
                name="Humidité (%)"
                stroke={colorHum}
                strokeWidth={2}
                fill="url(#humGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-text-muted bg-text-muted/5 border-text-muted/20 absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-2xl border border-dashed">
            <span className="mb-1 font-medium">Aucune donnée historique</span>
          </div>
        )}
      </div>
    </div>
  );
}
