'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function StatsHeader() {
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
    <header className="border-b border-purple-500/30 bg-gradient-to-b from-card to-transparent">
      <div className="px-4 py-8 md:px-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
              📊 ESTADÍSTICAS
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Análisis de Ventas y Tendencias • Real-time Data • {currentTime}
            </p>
          </div>
          <Link
            href="/market"
            className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 rounded-lg text-cyan-400 text-sm font-medium transition-all"
          >
            Volver
          </Link>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent" />
    </header>
  );
}
