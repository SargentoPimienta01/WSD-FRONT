'use client';

import type { Drink } from '@/context/SalesContext';

interface StatsSummaryProps {
  drinks: Drink[];
  sales: any[];
  totalSales: number;
}

export default function StatsSummary({
  drinks,
  sales,
  totalSales,
}: StatsSummaryProps) {
  const totalDrinksSold = drinks.reduce((sum, d) => sum + d.totalSold, 0);
  const topDrink = drinks.reduce((prev, curr) =>
    curr.totalSold > prev.totalSold ? curr : prev
  );
  const avgPrice = drinks.reduce((sum, d) => sum + d.currentPrice, 0) / drinks.length;

  return (
    <section className="px-4 py-8 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        {/* Total Sales */}
        <div className="neon-card border-2 border-purple-500/50 p-6">
          <p className="text-xs text-muted-foreground mb-2">VENTAS TOTALES</p>
          <p className="text-4xl font-mono font-black text-purple-300">
            ${totalSales.toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground mt-2">{sales.length} transacciones</p>
        </div>

        {/* Drinks Sold */}
        <div className="neon-card border-2 border-cyan-500/50 p-6">
          <p className="text-xs text-muted-foreground mb-2">TRAGOS VENDIDOS</p>
          <p className="text-4xl font-mono font-black text-cyan-300">
            {totalDrinksSold}
          </p>
          <p className="text-sm text-muted-foreground mt-2">Unidades</p>
        </div>

        {/* Top Drink */}
        <div className="neon-card border-2 border-green-500/50 p-6">
          <p className="text-xs text-muted-foreground mb-2">MÁS VENDIDO</p>
          <p className="text-2xl font-bold text-green-400 truncate">
            {topDrink.name}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            {topDrink.totalSold} vendidos
          </p>
        </div>

        {/* Average Price */}
        <div className="neon-card border-2 border-orange-500/50 p-6">
          <p className="text-xs text-muted-foreground mb-2">PRECIO PROMEDIO</p>
          <p className="text-4xl font-mono font-black text-orange-400">
            ${avgPrice.toFixed(2)}
          </p>
          <p className="text-sm text-muted-foreground mt-2">Por unidad</p>
        </div>
      </div>
    </section>
  );
}
