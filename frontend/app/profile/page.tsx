'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { ArrowLeftIcon, HomeIcon } from '@heroicons/react/24/outline';

import { UserCard } from '@/components/profile/UserCard';
import { FoyerConfigCard } from '@/components/profile/FoyerConfigCard';
import { MembersCard } from '@/components/profile/MembersCard';

export default function ProfilePage() {
  const { logout } = useAuth();
  const {
    profile,
    members,
    isLoading,
    isInviting,
    inviteMessage,
    inviteMember,
    removeMember,
  } = useProfile();

  if (isLoading) {
    return (
      <div className="bg-background flex min-h-screen items-center justify-center">
        <div className="border-text-muted/20 border-t-text-main h-10 w-10 animate-spin rounded-full border-4" />
      </div>
    );
  }

  if (!profile) return null;

  const mainFoyer = profile.foyers?.[0];
  const currentUserRole = mainFoyer?.pivot?.role || 'member';
  const isAdmin = currentUserRole === 'admin';

  return (
    <main className="bg-background selection:bg-text-muted/30 relative min-h-screen overflow-hidden pb-12 font-sans">
      <div className="pointer-events-none absolute top-[-10%] left-[-10%] h-[50vh] w-[50vw]" />

      <div className="relative z-10 mx-auto max-w-[1000px] px-4 pt-8 md:px-8 md:pt-12">
        <header className="mb-12">
          <Link
            href="/"
            className="text-text-muted hover:text-text-main mb-6 inline-flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4" /> Retour au Dashboard
          </Link>
          <h1 className="text-text-main text-4xl font-light tracking-tight md:text-5xl">
            Mon Compte
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <UserCard profile={profile} isAdmin={isAdmin} onLogout={logout} />

          <div className="space-y-6 md:col-span-2">
            {mainFoyer ? (
              <>
                <FoyerConfigCard foyer={mainFoyer} isAdmin={isAdmin} />

                <MembersCard
                  members={members}
                  currentUserId={profile.id}
                  isAdmin={isAdmin}
                  isInviting={isInviting}
                  inviteMessage={inviteMessage}
                  onInvite={inviteMember}
                  onRemove={removeMember}
                />
              </>
            ) : (
              <div className="border-text-muted/20 bg-surface/30 rounded-3xl border-2 border-dashed py-12 text-center backdrop-blur-sm">
                <HomeIcon className="text-text-muted mx-auto mb-4 h-12 w-12 opacity-50" />
                <h3 className="text-text-main mb-2 text-xl font-medium">
                  Aucun foyer associé
                </h3>
                <p className="text-text-muted mx-auto max-w-md">
                  Demandez à l`&apos;administrateur de votre domicile de vous
                  inviter.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
