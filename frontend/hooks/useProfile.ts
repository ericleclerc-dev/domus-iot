import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE } from '@/config/api';

import { AuthUser, Member } from '@/types/types';

export function useProfile() {
  const { token, logout } = useAuth();

  const [profile, setProfile] = useState<AuthUser | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isInviting, setIsInviting] = useState(false);
  const [inviteMessage, setInviteMessage] = useState({ type: '', text: '' });

  const fetchProfileAndMembers = useCallback(async () => {
    if (!token) return;
    setIsLoading(true);

    try {
      const headers = {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      };

      const resProfile = await fetch(`${API_BASE}/user`, { headers });
      if (resProfile.status === 401) {
        logout();
        return;
      }
      if (!resProfile.ok) throw new Error('Erreur chargement profil');

      const userData = await resProfile.json();
      setProfile(userData);

      if (userData.foyers && userData.foyers.length > 0) {
        const resMembers = await fetch(`${API_BASE}/foyer/members`, {
          headers,
        });
        if (resMembers.ok) {
          setMembers(await resMembers.json());
        }
      }
    } catch (error) {
      console.error('Erreur profile API:', error);
    } finally {
      setIsLoading(false);
    }
  }, [token, logout]);

  useEffect(() => {
    fetchProfileAndMembers();
  }, [fetchProfileAndMembers]);

  const inviteMember = async (email: string) => {
    if (!token) return false;
    setIsInviting(true);
    setInviteMessage({ type: '', text: '' });

    try {
      const res = await fetch(`${API_BASE}/foyer/invite`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setInviteMessage({
          type: 'success',
          text: 'Membre invité avec succès !',
        });
        await fetchProfileAndMembers();
        return true;
      } else {
        setInviteMessage({
          type: 'error',
          text: data.error || "Erreur lors de l'invitation.",
        });
        return false;
      }
    } catch {
      setInviteMessage({ type: 'error', text: 'Erreur réseau.' });
      return false;
    } finally {
      setIsInviting(false);
    }
  };

  const removeMember = async (userId: number, currentUserId: number) => {
    if (!token) return;

    try {
      const res = await fetch(`${API_BASE}/foyer/members/${userId}`, {
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        if (currentUserId === userId) {
          window.location.reload();
        } else {
          setMembers((prev) => prev.filter((m) => m.id !== userId));
        }
      } else {
        const data = await res.json();
        alert(data.error || 'Erreur lors de la suppression');
      }
    } catch (error) {
      console.error(error);
    }
  };

  return {
    profile,
    members,
    isLoading,
    isInviting,
    inviteMessage,
    inviteMember,
    removeMember,
  };
}
