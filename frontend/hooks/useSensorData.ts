import { useState, useEffect, useCallback } from 'react';
import { SensorData, HistoryPoint } from '@/types/types';
import { API_BASE } from '@/config/api';
import { useAuth } from '@/context/AuthContext';

export function useSensorData(timeRange: '24h' | '7j') {
  const { token, logout } = useAuth();

  const [data, setData] = useState<SensorData | null>(null);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );

  const fetchData = useCallback(
    async (isSilent = false) => {
      if (!token) return;

      if (!isSilent) setStatus('loading');

      try {
        const headers = {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        };

        const [dataRes, historyRes] = await Promise.all([
          fetch(`${API_BASE}/sensor-data`, { headers }),
          fetch(`${API_BASE}/sensor-history?range=${timeRange}`, { headers }),
        ]);

        if (dataRes.status === 401 || historyRes.status === 401) {
          logout();
          return;
        }

        if (!dataRes.ok || !historyRes.ok) {
          throw new Error('Erreur de communication API');
        }

        const currentData = await dataRes.json();
        const rawHistory = await historyRes.json();

        if (currentData) {
          setData({
            temperature: Number(currentData.temperature),
            humidity: Number(currentData.humidity),
            updated_at: currentData.updated_at,
          });
        }

        const historyArray = Array.isArray(rawHistory)
          ? rawHistory
          : rawHistory.data || [];

        const formattedHistory: HistoryPoint[] = historyArray.map(
          (point: {
            time?: string;
            temperature?: string | number;
            humidity?: string | number;
          }) => ({
            time: point.time || '',
            temperature: Number(point.temperature || 0),
            humidity: Number(point.humidity || 0),
          })
        );

        setHistory(formattedHistory);
        setStatus('success');
      } catch (err) {
        console.error('Erreur API (Capteurs):', err);
        setStatus('error');
      }
    },
    [timeRange, token, logout]
  );

  useEffect(() => {
    fetchData(false);

    const intervalId = setInterval(() => {
      fetchData(true);
    }, 10000);

    return () => clearInterval(intervalId);
  }, [fetchData]);

  return { data, history, status, refetch: () => fetchData(false) };
}
