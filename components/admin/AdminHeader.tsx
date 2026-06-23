'use client';

import type { User } from '@/context/AuthContext';

interface AdminHeaderProps {
  user: User;
  onLogout: () => void;
}

export default function AdminHeader({ user, onLogout }: AdminHeaderProps) {
  return (
    <header className="border-b border-orange-500/30 bg-gradient-to-b from-card to-transparent">
      <div className="px-4 py-8 md:px-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-orange-400 drop-shadow-[0_0_10px_rgba(255,165,0,0.8)]">
              🛡️ ADMIN PANEL
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              Gestión del Sistema • {user.username}
            </p>
          </div>
          <button
            onClick={onLogout}
            className="px-6 py-3 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 rounded-lg text-red-400 font-medium transition-all"
          >
            Salir
          </button>
        </div>
      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
    </header>
  );
}
