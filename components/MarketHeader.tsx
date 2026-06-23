'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { User } from '@/context/AuthContext';

interface MarketHeaderProps {
  user: User;
  onLogout: () => void;
}

export default function MarketHeader({ user, onLogout }: MarketHeaderProps) {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-cyan-500/30 bg-gradient-to-b from-card to-transparent relative">
      <div className="px-4 py-6 md:px-8">
        <div className="flex items-center justify-between mb-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-green-400 rounded-lg flex items-center justify-center">
              <span className="text-black font-black text-lg">LX</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                THE LIQUID EXCHANGE
              </h1>
              <p className="text-xs text-muted-foreground">
                Bar Gamification System • Wall Street Edition
              </p>
            </div>
          </div>

          {/* User & Time */}
          <div className="hidden md:flex items-center gap-6">
            <div className="text-right">
              <div className="text-sm text-muted-foreground">
                Hola, {user.username}
              </div>
              <div className="text-2xl font-mono font-bold text-cyan-300">
                {currentTime}
              </div>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 rounded-lg text-red-400 text-sm font-medium transition-all"
            >
              Salir
            </button>
          </div>
        </div>

        {/* Mobile User & Actions */}
        <div className="md:hidden flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {user.username} • {currentTime}
          </div>
          <button
            onClick={onLogout}
            className="px-3 py-1 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 rounded text-red-400 text-xs font-medium transition-all"
          >
            Salir
          </button>
        </div>
      </div>

      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
    </header>
  );
}
