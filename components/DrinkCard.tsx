'use client';

import type { Drink } from '@/context/SalesContext';

interface DrinkCardProps {
  drink: Drink;
}

export default function DrinkCard({ drink }: DrinkCardProps) {
  const getTrendColor = () => {
    if (drink.percentChange < 0) {
      return 'text-red-500';
    }
    if (drink.percentChange > 0) {
      return 'text-green-400';
    }
    return 'text-yellow-400';
  };

  const getTrendArrow = () => {
    if (drink.percentChange < 0) {
      return '▼';
    }
    if (drink.percentChange > 0) {
      return '▲';
    }
    return '—';
  };

  const getSparklineHeight = (value: number) => {
    const min = Math.min(...drink.sparklineData);
    const max = Math.max(...drink.sparklineData);
    const range = max - min || 1;
    return ((value - min) / range) * 100;
  };

  return (
    <div className="neon-card group hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all duration-300">
      {/* Header - Drink Name */}
      <div className="border-b border-cyan-500/20 px-4 pt-4 pb-3">
        <h3 className="font-bold text-lg text-foreground truncate">
          {drink.name}
        </h3>
      </div>

      {/* Body */}
      <div className="px-4 py-4">
        {/* Current Price - Large and Prominent */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-1">CURRENT</p>
          <p className="text-4xl font-mono font-black text-cyan-300">
            ${drink.currentPrice.toFixed(2)}
          </p>
        </div>

        {/* Trend Indicator */}
        <div className="mb-4 flex items-baseline gap-2">
          <span className={`text-3xl font-black ${getTrendColor()}`}>
            {getTrendArrow()}
          </span>
          <span className={`text-2xl font-bold ${getTrendColor()}`}>
            {Math.abs(drink.percentChange)}%
          </span>
        </div>

        {/* Price Range */}
        <div className="bg-black/40 rounded p-3 mb-4">
          <div className="flex justify-between text-xs text-muted-foreground mb-2">
            <span>BASE</span>
            <span>MAX</span>
          </div>
          <div className="flex justify-between text-sm font-mono font-bold text-foreground">
            <span>${drink.basePrice.toFixed(2)}</span>
            <span>${drink.maxPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Sparkline Graph */}
        <div className="bg-black/60 rounded p-3">
          <p className="text-xs text-muted-foreground mb-2">[PRICE TREND]</p>
          <div className="h-12 flex items-end justify-between gap-1">
            {drink.sparklineData.map((value, idx) => (
              <div
                key={idx}
                className={`flex-1 rounded-t transition-all ${
                  drink.percentChange < 0
                    ? 'bg-red-500/70'
                    : 'bg-green-400/70'
                }`}
                style={{
                  height: `${getSparklineHeight(value)}%`,
                  minHeight: '2px',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Footer - Last Updated */}
      <div className="border-t border-cyan-500/20 px-4 py-2">
        <p className="text-xs text-muted-foreground text-center">
          Live update
        </p>
      </div>
    </div>
  );
}
