'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  LightBulbIcon,
  SparklesIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import {
  HomeIcon as HomeSolid,
  LightBulbIcon as LightBulbSolid,
  SparklesIcon as SparklesSolid,
  UserIcon as UserSolid,
} from '@heroicons/react/24/solid';

const navItems = [
  {
    name: 'Accueil',
    href: '/dashboard',
    icon: HomeIcon,
    activeIcon: HomeSolid,
  },
  {
    name: 'Éclairage',
    href: '/lighting',
    icon: LightBulbIcon,
    activeIcon: LightBulbSolid,
  },
  {
    name: 'Routines',
    href: '/routines',
    icon: SparklesIcon,
    activeIcon: SparklesSolid,
  },
  { name: 'Compte', href: '/profile', icon: UserIcon, activeIcon: UserSolid },
];

export function FloatingDock() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 md:w-auto">
      <nav className="bg-surface/90 border-text-muted/10 mx-auto flex items-center justify-between gap-1 rounded-full border p-1.5 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] backdrop-blur-2xl md:justify-center md:gap-2 md:p-2">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.name === 'Compte' && pathname === '/settings');
          const Icon = isActive ? item.activeIcon : item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative flex flex-1 items-center justify-center rounded-full px-3 py-2.5 transition-all duration-500 ease-out md:flex-none md:px-4 md:py-3 ${
                isActive
                  ? 'bg-text-main text-background shadow-md'
                  : 'text-text-muted hover:text-text-main hover:bg-text-muted/5'
              }`}
              aria-label={item.name}
            >
              <Icon
                className={`h-6 w-6 transition-transform duration-300 md:h-5 md:w-5 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
              />

              <span
                className={`overflow-hidden text-sm font-medium whitespace-nowrap transition-all duration-500 ease-out ${
                  isActive
                    ? 'ml-2 w-auto max-w-[80px] opacity-100 md:px-1'
                    : 'ml-0 max-w-0 opacity-0'
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
