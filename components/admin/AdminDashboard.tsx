'use client';

import Link from 'next/link';

interface AdminDashboardProps {
  onResetData: () => void;
}

export default function AdminDashboard({ onResetData }: AdminDashboardProps) {
  return (
    <section className="px-4 py-12 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-foreground mb-8">Panel de Control</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* System Status */}
          <div className="neon-card border-2 border-green-500/50 p-8">
            <h3 className="text-2xl font-bold text-green-400 mb-4">Estado del Sistema</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-black/40 rounded">
                <span className="text-foreground">Status</span>
                <span className="text-green-400 font-bold">🟢 ONLINE</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-black/40 rounded">
                <span className="text-foreground">Base de Datos</span>
                <span className="text-green-400 font-bold">localStorage ✓</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-black/40 rounded">
                <span className="text-foreground">API Status</span>
                <span className="text-green-400 font-bold">Conectado</span>
              </div>
            </div>
          </div>

          {/* Quick Access */}
          <div className="neon-card border-2 border-cyan-500/50 p-8">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">Acceso Rápido</h3>
            <div className="space-y-3">
              <Link
                href="/market"
                className="block w-full p-3 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-500/50 rounded text-cyan-400 font-medium transition-all text-center"
              >
                Ver Mercado
              </Link>
              <Link
                href="/ranking"
                className="block w-full p-3 bg-orange-500/20 hover:bg-orange-500/40 border border-orange-500/50 rounded text-orange-400 font-medium transition-all text-center"
              >
                Ver Ranking
              </Link>
              <Link
                href="/stats"
                className="block w-full p-3 bg-purple-500/20 hover:bg-purple-500/40 border border-purple-500/50 rounded text-purple-400 font-medium transition-all text-center"
              >
                Ver Estadísticas
              </Link>
            </div>
          </div>
        </div>

        {/* System Actions */}
        <div className="neon-card border-2 border-red-500/50 p-8">
          <h3 className="text-2xl font-bold text-red-400 mb-6">Acciones del Sistema</h3>

          <div className="space-y-4">
            <div className="bg-black/40 p-6 rounded">
              <h4 className="font-bold text-foreground mb-2">Reiniciar Datos</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Elimina todos los registros de ventas y reinicia los datos a los valores iniciales.
                Esta acción no puede deshacerse.
              </p>
              <button
                onClick={onResetData}
                className="w-full px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-all duration-200"
              >
                REINICIAR TODOS LOS DATOS
              </button>
            </div>

            <div className="bg-black/40 p-6 rounded border-l-4 border-yellow-500">
              <h4 className="font-bold text-yellow-400 mb-2">Información</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Los datos se guardan en localStorage del navegador</li>
                <li>• Los datos persisten entre sesiones</li>
                <li>• Puedes usar múltiples dispositivos con acceso simultáneo</li>
                <li>• No hay sincronización en tiempo real entre dispositivos</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
