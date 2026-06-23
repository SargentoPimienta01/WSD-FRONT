'use client';

import type { Drink } from '@/context/SalesContext';

interface POSGridProps {
  drinks: Drink[];
  onAddToCart: (drinkId: string) => void;
}

export default function POSGrid({ drinks, onAddToCart }: POSGridProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-green-400 mb-6 drop-shadow-[0_0_10px_rgba(74,222,128,0.8)]">
        Selecciona un trago
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {drinks.map(drink => (
          <button
            key={drink.id}
            onClick={() => onAddToCart(drink.id)}
            className="neon-card border-2 border-green-500/50 hover:border-green-400 p-4 text-left transition-all duration-200 hover:shadow-[0_0_20px_rgba(74,222,128,0.4)]"
          >
            <div className="font-bold text-foreground mb-2 text-sm md:text-base truncate">
              {drink.name}
            </div>
            <div className="text-2xl md:text-3xl font-mono font-black text-green-400">
              ${drink.currentPrice.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              Click para agregar
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
