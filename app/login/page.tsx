'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, type UserRole } from '@/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('client');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username || !password) {
      setError('Por favor ingresa usuario y contraseña');
      return;
    }

    if (login(username, password, selectedRole)) {
      // Redirect based on role
      if (selectedRole === 'bartender') {
        router.push('/pos');
      } else if (selectedRole === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    } else {
      setError('Error al iniciar sesión');
    }
  };

  const handleQuickLogin = (role: UserRole) => {
    if (login(`demo_${role}`, 'demo', role)) {
      if (role === 'bartender') {
        router.push('/pos');
      } else if (role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    }
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Grid background */}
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

      <div className="relative z-10 w-full max-w-md">
        <div className="neon-card border-2 border-cyan-500/50 p-8 md:p-12">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              🍸
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] mt-2">
              THE LIQUID EXCHANGE
            </h2>
            <p className="text-muted-foreground text-sm mt-2">Cyberpunk Bar System</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ingresa tu usuario"
                className="w-full px-4 py-2 bg-input border border-cyan-500/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                className="w-full px-4 py-2 bg-input border border-cyan-500/30 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-3">Tipo de acceso</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRole('client')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedRole === 'client'
                      ? 'bg-cyan-500/50 border border-cyan-400 text-foreground'
                      : 'bg-input border border-cyan-500/30 text-muted-foreground hover:border-cyan-400'
                  }`}
                >
                  Cliente
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('bartender')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedRole === 'bartender'
                      ? 'bg-cyan-500/50 border border-cyan-400 text-foreground'
                      : 'bg-input border border-cyan-500/30 text-muted-foreground hover:border-cyan-400'
                  }`}
                >
                  Bartender
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRole('admin')}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedRole === 'admin'
                      ? 'bg-cyan-500/50 border border-cyan-400 text-foreground'
                      : 'bg-input border border-cyan-500/30 text-muted-foreground hover:border-cyan-400'
                  }`}
                >
                  Admin
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]"
            >
              Ingresar
            </button>
          </form>

          {/* Quick login demo */}
          <div className="border-t border-cyan-500/20 pt-6">
            <p className="text-xs text-muted-foreground text-center mb-3">O ingresa como demo:</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleQuickLogin('client')}
                className="py-2 px-2 bg-green-500/20 hover:bg-green-500/40 border border-green-500/50 rounded-lg text-green-400 text-xs font-medium transition-all"
              >
                Demo Cliente
              </button>
              <button
                onClick={() => handleQuickLogin('bartender')}
                className="py-2 px-2 bg-blue-500/20 hover:bg-blue-500/40 border border-blue-500/50 rounded-lg text-blue-400 text-xs font-medium transition-all"
              >
                Demo Bartender
              </button>
              <button
                onClick={() => handleQuickLogin('admin')}
                className="py-2 px-2 bg-orange-500/20 hover:bg-orange-500/40 border border-orange-500/50 rounded-lg text-orange-400 text-xs font-medium transition-all"
              >
                Demo Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
