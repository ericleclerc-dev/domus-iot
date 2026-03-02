'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE } from '@/config/api';
import {
  HomeIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
} from '@heroicons/react/24/outline';

export default function LoginPage() {
  const { login } = useAuth();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const endpoint = isLoginMode ? '/login' : '/register';
    const payload = isLoginMode
      ? { email, password }
      : { name, email, password };

    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.token, data.user);
      } else {
        setError(data.message || "Erreur lors de l'authentification");
      }
    } catch {
      setError('Erreur de connexion au serveur.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="bg-background selection:bg-text-muted/30 relative flex min-h-screen items-center justify-center p-4 font-sans">
      <div className="pointer-events-none absolute top-0 left-0 h-[50vh] w-full" />

      <div className="bg-surface/80 border-text-muted/10 relative z-10 w-full max-w-md rounded-3xl border p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex justify-center">
          <div className="bg-background border-text-muted/10 rounded-full border p-4 shadow-inner">
            <HomeIcon className="text-text-main h-8 w-8" />
          </div>
        </div>

        <h1 className="text-text-main mb-2 text-center text-2xl font-medium">
          {isLoginMode ? 'Bon retour' : 'Créer un compte'}
        </h1>
        <p className="text-text-muted mb-8 text-center text-sm">
          {isLoginMode
            ? 'Connectez-vous pour piloter votre foyer.'
            : 'Rejoignez votre maison connectée.'}
        </p>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLoginMode && (
            <div>
              <label className="text-text-muted mb-1.5 block text-xs font-medium tracking-wider uppercase">
                Nom
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-background border-text-muted/10 text-text-main focus:border-text-muted/30 w-full rounded-xl border px-4 py-3 text-sm focus:outline-none"
                placeholder="Ex: John"
              />
            </div>
          )}

          <div>
            <label className="text-text-muted mb-1.5 block text-xs font-medium tracking-wider uppercase">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-text-muted/10 text-text-main focus:border-text-muted/30 w-full rounded-xl border px-4 py-3 text-sm focus:outline-none"
              placeholder="votre@email.com"
            />
          </div>

          <div>
            <label className="text-text-muted mb-1.5 block text-xs font-medium tracking-wider uppercase">
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background border-text-muted/10 text-text-main focus:border-text-muted/30 w-full rounded-xl border px-4 py-3 text-sm focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-text-main text-background mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {isLoading ? (
              'Chargement...'
            ) : isLoginMode ? (
              <>
                <ArrowRightOnRectangleIcon className="h-5 w-5" /> Se connecter
              </>
            ) : (
              <>
                <UserPlusIcon className="h-5 w-5" /> S&apos;inscrire
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => {
              setIsLoginMode(!isLoginMode);
              setError('');
            }}
            className="text-text-muted hover:text-text-main text-sm transition-colors"
          >
            {isLoginMode
              ? "Pas encore de compte ? S'inscrire"
              : 'Déjà un compte ? Se connecter'}
          </button>
        </div>
      </div>
    </main>
  );
}
