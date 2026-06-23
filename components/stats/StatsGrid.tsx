'use client';

import type { Drink } from '@/context/SalesContext';

interface StatsGridProps {
  drinks: Drink[];
}

export default function StatsGrid({ drinks }: StatsGridProps) {
  const sortedByPrice = [...drinks].sort((a, b) => b.currentPrice - a.currentPrice);
  const sortedBySold = [...drinks].sort((a, b) => b.totalSold - a.totalSold);

  return (
    <section className="px-4 py-8 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Drinks by Price */}
        <div>
          <h3 className="text-2xl font-bold text-cyan-400 mb-6 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
            Precios más Altos
          </h3>
          <div className="space-y-3">
            {sortedByPrice.map((drink, idx) => (
              <div key={drink.id} className="neon-card border-2 border-cyan-500/30 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg font-bold text-cyan-300">#{idx + 1}</span>
                      <span className="font-bold text-foreground">{drink.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {drink.totalSold} vendidos
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-mono font-black text-cyan-300">
                      ${drink.currentPrice.toFixed(2)}
                    </div>
                    <div
                      className={`text-xs font-bold ${
                        drink.percentChange > 0 ? 'text-green-400' : 'text-red-500'
                      }`}
                    >
                      {drink.percentChange > 0 ? '+' : ''}{drink.percentChange}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Drinks by Sales */}
        <div>
          <h3 className="text-2xl font-bold text-green-400 mb-6 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]">
            Más Vendidos
          </h3>
          <div className="space-y-3">
            {sortedBySold.map((drink, idx) => {
              const maxSold = Math.max(...sortedBySold.map(d => d.totalSold), 1);
              const percentage = (drink.totalSold / maxSold) * 100;
              return (
                <div key={drink.id} className="neon-card border-2 border-green-500/30 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-green-400">#{idx + 1}</span>
                      <span className="font-bold text-foreground">{drink.name}</span>
                    </div>
                    <div className="text-lg font-mono font-black text-green-300">
                      {drink.totalSold}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="bg-black/40 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="mt-2 text-xs text-muted-foreground">
                    Precio: ${drink.currentPrice.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
