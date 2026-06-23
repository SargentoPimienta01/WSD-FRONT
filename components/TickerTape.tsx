'use client';

import type { Drink } from '@/context/SalesContext';

interface TickerTapeProps {
  drinks: Drink[];
}

export default function TickerTape({ drinks }: TickerTapeProps) {
  // Double the drinks array for continuous scrolling effect
  const tickerItems = [...drinks, ...drinks];

  return (
    <div className="bg-black/60 border-y border-cyan-500/30 overflow-hidden py-3">
      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {tickerItems.map((drink, idx) => {
          const trendColor =
            drink.percentChange < 0
              ? 'text-red-500'
              : drink.percentChange > 0
                ? 'text-green-400'
                : 'text-yellow-400';

          const trendArrow =
            drink.percentChange < 0 ? '▼' : drink.percentChange > 0 ? '▲' : '—';

          return (
            <div
              key={`${drink.id}-${idx}`}
              className="flex items-center gap-3 font-mono text-sm md:text-base"
            >
              <span className="font-bold text-foreground">{drink.name.toUpperCase()}</span>
              <span className="text-cyan-300 font-bold">
                ${drink.currentPrice.toFixed(2)}
              </span>
              <span className={`font-bold ${trendColor}`}>
                {trendArrow}
                {Math.abs(drink.percentChange)}%
              </span>
              <span className="text-muted-foreground">|</span>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 30s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
