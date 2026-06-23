'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { User } from '@/context/AuthContext';

interface POSHeaderProps {
  user: User;
  onLogout: () => void;
}

export default function POSHeader({ user, onLogout }: POSHeaderProps) {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit',
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-cyan-500/30 bg-gradient-to-b from-card to-transparent">
      <div className="px-4 py-6 md:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]">
              SYSTEM POS
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {user.username} • {currentTime}
            </p>
          </div>

          <div className="flex gap-3">
            <Link
              href="/market"
              className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 rounded-lg text-cyan-400 text-sm font-medium transition-all"
            >
              Volver
            </Link>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 rounded-lg text-red-400 text-sm font-medium transition-all"
            >
              Salir
            </button>
          </div>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent" />
    </header>
  );
}
