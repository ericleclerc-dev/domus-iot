import Link from 'next/link';
import {
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline';
import { AuthUser } from '@/types/types';
import { GlobeAltIcon } from '@heroicons/react/16/solid';

interface UserCardProps {
  profile: AuthUser;
  isAdmin: boolean;
  onLogout: () => void;
}

export function UserCard({ profile, isAdmin, onLogout }: UserCardProps) {
  return (
    <div className="space-y-6 md:col-span-1">
      <div className="border-text-muted/10 bg-surface/80 flex flex-col items-center rounded-3xl border p-8 text-center backdrop-blur-xl">
        <div className="border-text-muted/20 relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border bg-gradient-to-br from-zinc-700 to-zinc-900 shadow-xl">
          <UserCircleIcon className="text-text-muted/50 h-12 w-12" />
          {isAdmin && (
            <div className="border-surface absolute -bottom-2 rounded-full border-2 bg-indigo-500 px-2 py-0.5 text-[10px] font-bold text-white uppercase">
              Admin
            </div>
          )}
        </div>
        <h2 className="text-text-main mb-1 text-xl font-medium">
          {profile.name}
        </h2>
        <p className="text-text-muted mb-6 text-sm">{profile.email}</p>

        <div className="bg-text-muted/10 mb-6 h-px w-full" />

        <div className="text-text-muted/70 w-full space-y-2 text-left text-xs">
          <p>
            Membre depuis :{' '}
            <span className="text-text-muted font-medium">
              {new Date(profile.created_at).toLocaleDateString('fr-FR')}
            </span>
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          href="/"
          className="border-text-muted/20 bg-background text-text-main hover:bg-surface flex w-full items-center justify-center gap-2 rounded-2xl border py-4 text-sm font-medium transition-colors"
        >
          <GlobeAltIcon className="h-5 w-5" /> Page de présentation
        </Link>

        <Link
          href="/settings"
          className="border-text-muted/20 bg-surface/50 text-text-main hover:bg-surface/80 flex w-full items-center justify-center gap-2 rounded-2xl border py-4 text-sm font-medium transition-colors"
        >
          <Cog6ToothIcon className="h-5 w-5" /> Paramètres de l&apos;application
        </Link>

        <button
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 py-4 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" /> Se déconnecter
        </button>
      </div>
    </div>
  );
}
