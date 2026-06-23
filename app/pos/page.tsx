'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useSales } from '@/context/SalesContext';
import POSHeader from '@/components/pos/POSHeader';
import POSGrid from '@/components/pos/POSGrid';
import POSCart from '@/components/pos/POSCart';

export default function POSPage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { drinks } = useSales();
  const [cart, setCart] = useState<{ drinkId: string; quantity: number }[]>([]);

  useEffect(() => {
    // Check if user is authenticated and is a bartender or admin
    if (!user || (user.role !== 'bartender' && user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, router]);

  const addToCart = (drinkId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.drinkId === drinkId);
      if (existing) {
        return prev.map(item =>
          item.drinkId === drinkId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { drinkId, quantity: 1 }];
    });
  };

  const removeFromCart = (drinkId: string) => {
    setCart(prev => prev.filter(item => item.drinkId !== drinkId));
  };

  const updateQuantity = (drinkId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(drinkId);
    } else {
      setCart(prev =>
        prev.map(item =>
          item.drinkId === drinkId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) return null;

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
        <POSHeader user={user} onLogout={handleLogout} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-4 md:p-8">
          {/* Drinks Grid */}
          <div className="lg:col-span-3">
            <POSGrid drinks={drinks} onAddToCart={addToCart} />
          </div>

          {/* Cart */}
          <div className="lg:col-span-1">
            <POSCart
              cart={cart}
              drinks={drinks}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
