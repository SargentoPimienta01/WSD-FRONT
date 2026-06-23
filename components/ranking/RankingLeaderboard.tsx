'use client';

import { useState, useEffect } from 'react';
import type { Drink } from '@/context/SalesContext';

interface RankingLeaderboardProps {
  drinks: Drink[];
}

const POSITION_COLORS = [
  'bg-yellow-500/20 border-yellow-500/50',      // 1st - Gold
  'bg-gray-400/20 border-gray-400/50',           // 2nd - Silver
  'bg-orange-600/20 border-orange-600/50',       // 3rd - Bronze
  'bg-purple-500/20 border-purple-500/50',       // 4th+
];

const POSITION_BADGES = ['🥇', '🥈', '🥉'];

export default function RankingLeaderboard({ drinks }: RankingLeaderboardProps) {
  const [animatedDrinks, setAnimatedDrinks] = useState(drinks);
  const [prevPositions, setPrevPositions] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    // Track position changes for animation
    const newPositions = new Map<string, number>();
    drinks.forEach((drink, idx) => {
      newPositions.set(drink.id, idx);
    });

    setPrevPositions(new Map(newPositions));
    setAnimatedDrinks(drinks);
  }, [drinks]);

  const getPositionBadge = (position: number) => {
    if (position < 3) return POSITION_BADGES[position];
    return `#${position + 1}`;
  };

  const getPositionColor = (position: number) => {
    return POSITION_COLORS[Math.min(position, 3)];
  };

  const getTrendIndicator = (drink: Drink, position: number) => {
    if (drink.totalSold === 0) return '—';
    if (position === 0) return '↑';
    return '↓';
  };

  return (
    <section className="px-4 py-12 md:px-8">
      <div className="space-y-3 max-w-4xl mx-auto">
        {animatedDrinks.map((drink, position) => (
          <div
            key={drink.id}
            className={`neon-card border-2 p-6 transition-all duration-500 transform hover:scale-102 ${getPositionColor(
              position
            )}`}
            style={{
              animation: `slideIn 0.5s ease-out ${position * 0.1}s both`,
            }}
          >
            <div className="grid grid-cols-12 gap-4 items-center">
              {/* Position Badge */}
              <div className="col-span-2 md:col-span-1 text-center">
                <div className="text-4xl md:text-5xl font-black drop-shadow-lg">
                  {getPositionBadge(position)}
                </div>
              </div>

              {/* Drink Name & Progress */}
              <div className="col-span-10 md:col-span-7">
                <div className="mb-2">
                  <h3 className="text-xl md:text-2xl font-bold text-foreground">
                    {drink.name}
                  </h3>
                </div>

                {/* Progress Bar */}
                <div className="bg-black/40 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-green-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min((drink.totalSold / Math.max(...animatedDrinks.map(d => d.totalSold), 1)) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="col-span-12 md:col-span-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">VENDIDOS</p>
                  <p className="text-3xl font-mono font-black text-cyan-300">
                    {drink.totalSold}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-muted-foreground">PRECIO ACTUAL</p>
                  <p className="text-2xl font-mono font-bold text-green-400">
                    ${drink.currentPrice.toFixed(2)}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">TENDENCIA</p>
                  <p
                    className={`text-3xl font-black ${
                      drink.percentChange > 0
                        ? 'text-green-400'
                        : drink.percentChange < 0
                          ? 'text-red-500'
                          : 'text-yellow-400'
                    }`}
                  >
                    {getTrendIndicator(drink, position)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
