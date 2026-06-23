'use client';

import { useSales } from '@/context/SalesContext';
import RankingLeaderboard from '@/components/ranking/RankingLeaderboard';
import RankingHeader from '@/components/ranking/RankingHeader';

export default function RankingPage() {
  const { drinks } = useSales();

  // Sort drinks by total sold
  const sortedDrinks = [...drinks].sort((a, b) => b.totalSold - a.totalSold);

  return (
    <main className="min-h-screen bg-black">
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
        <RankingHeader />
        <RankingLeaderboard drinks={sortedDrinks} />
      </div>
    </main>
  );
}
