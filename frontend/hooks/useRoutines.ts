import { useState, useEffect, useCallback } from 'react';
import { Routine } from '@/types/types';
import { API_BASE } from '@/config/api';
import { useAuth } from '@/context/AuthContext';

export function useRoutines() {
  const { token, logout } = useAuth();

  const [routines, setRoutines] = useState<Routine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchRoutines = useCallback(
    async (isSilent = false) => {
      if (!token) return;

      if (!isSilent) setIsLoading(true);
      setIsSyncing(true);

      try {
        const res = await fetch(`${API_BASE}/routines`, {
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          return;
        }

        if (!res.ok) throw new Error('Erreur lors du chargement des routines');

        const data = await res.json();
        setRoutines(data);
      } catch (error) {
        console.error('Erreur API (Routines):', error);
      } finally {
        setIsLoading(false);
        setIsSyncing(false);
      }
    },
    [token, logout]
  );

  const toggleRoutine = useCallback(
    async (id: number, currentStatus: boolean) => {
      if (!token) return;

      setRoutines((prev) =>
        prev.map((r) => (r.id === id ? { ...r, is_active: !currentStatus } : r))
      );

      try {
        const res = await fetch(`${API_BASE}/routines/${id}`, {
          method: 'PUT',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ is_active: !currentStatus }),
        });

        if (res.status === 401) {
          logout();
          return;
        }

        if (!res.ok) throw new Error('Échec de la bascule');
      } catch (error) {
        console.error(error);
        setRoutines((prev) =>
          prev.map((r) =>
            r.id === id ? { ...r, is_active: currentStatus } : r
          )
        );
      }
    },
    [token, logout]
  );

  const deleteRoutine = useCallback(
    async (id: number) => {
      if (!token) return;

      const previousRoutines = [...routines];

      setRoutines((prev) => prev.filter((r) => r.id !== id));

      try {
        const res = await fetch(`${API_BASE}/routines/${id}`, {
          method: 'DELETE',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.status === 401) {
          logout();
          return;
        }

        if (!res.ok) throw new Error('Échec suppression');
      } catch (error) {
        console.error(error);
        setRoutines(previousRoutines);
        alert('Erreur lors de la suppression.');
      }
    },
    [routines, token, logout]
  );

  const saveRoutine = useCallback(
    async (routineData: Partial<Routine>, editingId: number | null = null) => {
      if (!token) return { success: false };

      try {
        const url = editingId
          ? `${API_BASE}/routines/${editingId}`
          : `${API_BASE}/routines`;
        const method = editingId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(routineData),
        });

        if (res.status === 401) {
          logout();
          return { success: false };
        }

        if (!res.ok) throw new Error('Erreur de sauvegarde');

        const result = await res.json();

        if (editingId) {
          setRoutines((prev) =>
            prev.map((r) => (r.id === editingId ? result.data : r))
          );
        } else {
          setRoutines((prev) => [...prev, result.data]);
        }

        return { success: true };
      } catch (error) {
        console.error(error);
        return { success: false };
      }
    },
    [token, logout]
  );

  useEffect(() => {
    fetchRoutines(false);
  }, [fetchRoutines]);

  return {
    routines,
    isLoading,
    isSyncing,
    fetchRoutines,
    toggleRoutine,
    deleteRoutine,
    saveRoutine,
  };
}
