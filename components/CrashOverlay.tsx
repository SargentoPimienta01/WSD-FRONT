'use client';

export default function CrashOverlay() {
  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Red pulsing border */}
      <div className="absolute inset-0 border-4 border-red-600/80 neon-border-pulse" />

      {/* Crash banner */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <div className="bg-red-900/90 backdrop-blur-md px-8 py-12 rounded-lg border-2 border-red-500 shadow-[0_0_40px_rgba(255,0,64,0.6)]">
          <div className="text-center">
            <div className="text-6xl font-black mb-4 animate-pulse">
              <span className="text-red-500">⚠️</span> MARKET CRASH <span className="text-red-500">⚠️</span>
            </div>
            <div className="text-2xl font-bold text-red-300 font-mono tracking-wider mb-2">
              ALL DRINKS AT BASE PRICE
            </div>
            <div className="text-sm text-red-200 mt-4">
              Trading suspended • Emergency protocols activated
            </div>
          </div>
        </div>
      </div>

      {/* Scan lines effect */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            rgba(255, 0, 64, 0.15),
            rgba(255, 0, 64, 0.15) 1px,
            transparent 1px,
            transparent 2px
          )`,
          backgroundSize: '100% 2px',
          animation: 'scan 8s linear infinite',
        }}
      />

      <style jsx>{`
        @keyframes scan {
          0% {
            background-position: 0 0;
          }
          100% {
            background-position: 0 100%;
          }
        }
      `}</style>
    </div>
  );
}
