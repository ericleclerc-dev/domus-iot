import { useState, useEffect, useCallback } from 'react';
import { LEDState } from '@/types/types';
import { API_BASE } from '@/config/api';
import { useAuth } from '@/context/AuthContext';

export function useLedState() {
  const { token, logout } = useAuth();
  const [ledState, setLedState] = useState<LEDState | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading'
  );
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchLedState = useCallback(
    async (isSilent = false) => {
      if (!token) return;
      if (!isSilent) setStatus('loading');

      try {
        const res = await fetch(`${API_BASE}/led-state`, {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          return;
        }

        if (!res.ok) throw new Error('Erreur de récupération LED');

        const data = await res.json();
        setLedState(data);
        setStatus('success');
      } catch (error) {
        console.error('Erreur API (État LED):', error);
        setStatus('error');
      }
    },
    [token, logout]
  );

  const updateLedState = useCallback(
    async (newState: Partial<LEDState>) => {
      if (!token) return;
      setIsUpdating(true);

      setLedState((prev) => (prev ? { ...prev, ...newState } : null));

      try {
        const res = await fetch(`${API_BASE}/led-state`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newState),
        });

        if (res.status === 401) {
          logout();
          return;
        }

        if (!res.ok) throw new Error('Erreur lors de la modification');

        const data = await res.json();
        if (data.data) {
          setLedState(data.data);
        }
      } catch (error) {
        console.error('Erreur de mise à jour LED:', error);
        fetchLedState(true);
      } finally {
        setIsUpdating(false);
      }
    },
    [token, logout, fetchLedState]
  );

  useEffect(() => {
    fetchLedState(false);

    const intervalId = setInterval(() => {
      fetchLedState(true);
    }, 10000);

    return () => clearInterval(intervalId);
  }, [fetchLedState]);

  return {
    ledState,
    status,
    isUpdating,
    updateLedState,
    refetch: () => fetchLedState(false),
  };
}
