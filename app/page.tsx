'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useSales } from '@/context/SalesContext';
import MarketHeader from '@/components/MarketHeader';
import DrinkCard from '@/components/DrinkCard';
import TickerTape from '@/components/TickerTape';

export default function Page() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { drinks } = useSales();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) return null;

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      {/* Grid background effect */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(34, 211, 238, 0.05) 25%, rgba(34, 211, 238, 0.05) 26%, transparent 27%, transparent 74%, rgba(34, 211, 238, 0.05) 75%, rgba(34, 211, 238, 0.05) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(34, 211, 238, 0.05) 25%, rgba(34, 211, 238, 0.05) 26%, transparent 27%, transparent 74%, rgba(34, 211, 238, 0.05) 75%, rgba(34, 211, 238, 0.05) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10">
        <MarketHeader user={user} onLogout={handleLogout} />

        {/* Ticker Tape */}
        <TickerTape drinks={drinks} />

        {/* Main Market Grid */}
        <section className="px-4 py-8 md:px-8">
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              LIVE MARKET FLOOR
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              {drinks.length} drinks • Real-time price fluctuations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {drinks.map(drink => (
              <DrinkCard key={drink.id} drink={drink} />
            ))}
          </div>
        </section>

        {/* Navigation Links */}
        <section className="px-4 py-8 md:px-8 border-t border-cyan-500/20 mt-8">
          <div className="flex flex-wrap gap-4">
            <a
              href="/ranking"
              className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]"
            >
              Ver Ranking (F1 Style)
            </a>
            <a
              href="/stats"
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]"
            >
              Ver Estadísticas
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
