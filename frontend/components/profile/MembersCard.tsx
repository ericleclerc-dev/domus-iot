import { useState } from 'react';
import {
  UsersIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { Member } from '@/types/types';

interface MembersCardProps {
  members: Member[];
  currentUserId: number;
  isAdmin: boolean;
  isInviting: boolean;
  inviteMessage: { type: string; text: string };
  onInvite: (email: string) => Promise<boolean>;
  onRemove: (userId: number, currentUserId: number) => void;
}

export function MembersCard({
  members,
  currentUserId,
  isAdmin,
  isInviting,
  inviteMessage,
  onInvite,
  onRemove,
}: MembersCardProps) {
  const [inviteEmail, setInviteEmail] = useState('');

  const handleInviteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onInvite(inviteEmail);
    if (success) {
      setInviteEmail('');
    }
  };

  return (
    <div className="bg-surface/80 border-text-muted/10 rounded-3xl border p-8 backdrop-blur-xl">
      {/* En-tête */}
      <div className="mb-6 flex items-center gap-3">
        <div className="bg-text-muted/10 rounded-xl p-3">
          <UsersIcon className="text-text-main h-6 w-6" />
        </div>
        <div>
          <h3 className="text-text-main text-lg font-medium">
            Habitants du foyer
          </h3>
          <p className="text-text-muted text-sm">
            {members.length} membre{members.length > 1 ? 's' : ''} enregistré
            {members.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {isAdmin && (
        <form
          onSubmit={handleInviteSubmit}
          className="bg-background/50 border-text-muted/5 mb-8 flex flex-col gap-3 rounded-2xl border p-4 md:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Adresse email à inviter..."
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            className="bg-surface border-text-muted/10 text-text-main focus:border-text-muted/30 flex-1 rounded-xl border px-4 py-2.5 text-sm focus:outline-none"
          />
          <button
            type="submit"
            disabled={isInviting}
            className="bg-text-main text-background flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {isInviting ? (
              'Envoi...'
            ) : (
              <>
                <PlusIcon className="h-4 w-4" /> Ajouter
              </>
            )}
          </button>
        </form>
      )}

      {inviteMessage.text && (
        <div
          className={`mb-6 rounded-xl p-3 text-sm ${
            inviteMessage.type === 'error'
              ? 'bg-red-500/10 text-red-400'
              : 'bg-green-500/10 text-green-400'
          }`}
        >
          {inviteMessage.text}
        </div>
      )}

      <div className="space-y-3">
        {members.map((member) => (
          <div
            key={member.id}
            className="bg-background border-text-muted/5 flex items-center justify-between rounded-2xl border p-4"
          >
            <div className="flex items-center gap-3">
              <div className="bg-surface text-text-muted flex h-10 w-10 items-center justify-center rounded-full font-medium">
                {member.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-text-main text-sm font-medium">
                  {member.name} {currentUserId === member.id && '(Moi)'}
                </p>
                <p className="text-text-muted text-xs">{member.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${
                  member.role === 'admin'
                    ? 'bg-indigo-500/10 text-indigo-400'
                    : 'bg-text-muted/10 text-text-muted'
                }`}
              >
                {member.role === 'admin' ? 'Admin' : 'Membre'}
              </span>

              {(isAdmin || currentUserId === member.id) && (
                <button
                  onClick={() => {
                    const action =
                      currentUserId === member.id
                        ? 'quitter le foyer'
                        : `exclure ${member.name}`;
                    if (window.confirm(`Voulez-vous vraiment ${action} ?`)) {
                      onRemove(member.id, currentUserId);
                    }
                  }}
                  title={
                    currentUserId === member.id
                      ? 'Quitter le foyer'
                      : 'Exclure le membre'
                  }
                  className="text-text-muted rounded-full p-2 transition-colors hover:bg-red-500/10 hover:text-red-400"
                >
                  {currentUserId === member.id && !isAdmin ? (
                    <ArrowRightOnRectangleIcon className="h-4 w-4" />
                  ) : (
                    <TrashIcon className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
