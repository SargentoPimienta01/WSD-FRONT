'use client';

import { useSales } from '@/context/SalesContext';
import type { Drink } from '@/context/SalesContext';

interface POSCartProps {
  cart: { drinkId: string; quantity: number }[];
  drinks: Drink[];
  onUpdateQuantity: (drinkId: string, quantity: number) => void;
  onRemove: (drinkId: string) => void;
}

export default function POSCart({
  cart,
  drinks,
  onUpdateQuantity,
  onRemove,
}: POSCartProps) {
  const { addSale } = useSales();

  const calculateTotal = () => {
    return cart.reduce((sum, item) => {
      const drink = drinks.find(d => d.id === item.drinkId);
      return sum + (drink?.currentPrice || 0) * item.quantity;
    }, 0);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    // Process all sales
    cart.forEach(item => {
      addSale(item.drinkId, item.quantity);
    });

    alert('Venta registrada exitosamente');
    // Clear cart would need to be implemented
    window.location.reload();
  };

  const total = calculateTotal();

  return (
    <div className="neon-card border-2 border-cyan-500/50 p-6 sticky top-8">
      <h3 className="text-2xl font-bold text-cyan-400 mb-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
        CARRITO
      </h3>

      {cart.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">Carrito vacío</p>
        </div>
      ) : (
        <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
          {cart.map(item => {
            const drink = drinks.find(d => d.id === item.drinkId);
            if (!drink) return null;
            return (
              <div
                key={item.drinkId}
                className="bg-black/40 p-3 rounded border border-cyan-500/20"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-bold text-foreground text-sm truncate flex-1">
                    {drink.name}
                  </div>
                  <button
                    onClick={() => onRemove(item.drinkId)}
                    className="text-red-400 hover:text-red-300 font-bold ml-2"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.drinkId, item.quantity - 1)}
                      className="w-6 h-6 bg-cyan-500/30 hover:bg-cyan-500/50 rounded text-cyan-400 text-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-foreground">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.drinkId, item.quantity + 1)}
                      className="w-6 h-6 bg-cyan-500/30 hover:bg-cyan-500/50 rounded text-cyan-400 text-sm"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">
                      ${drink.currentPrice.toFixed(2)} c/u
                    </div>
                    <div className="font-bold text-cyan-300">
                      ${(drink.currentPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-cyan-500/30 my-4" />

      {/* Total */}
      <div className="bg-black/60 p-4 rounded mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-muted-foreground">Subtotal:</span>
          <span className="font-mono">${total.toFixed(2)}</span>
        </div>
        <div className="text-2xl font-bold text-cyan-300 flex justify-between">
          <span>TOTAL:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={cart.length === 0}
        className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-200 ${
          cart.length === 0
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'bg-green-500 hover:bg-green-600 text-black shadow-lg hover:shadow-[0_0_20px_rgba(74,222,128,0.5)]'
        }`}
      >
        PROCESAR VENTA
      </button>
    </div>
  );
}
