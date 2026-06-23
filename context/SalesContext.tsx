'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Drink {
  id: string;
  name: string;
  basePrice: number;
  maxPrice: number;
  currentPrice: number;
  percentChange: number;
  totalSold: number;
  sparklineData: number[];
}

export interface Sale {
  id: string;
  drinkId: string;
  drinkName: string;
  quantity: number;
  price: number;
  total: number;
  timestamp: number;
}

interface SalesContextType {
  drinks: Drink[];
  sales: Sale[];
  addSale: (drinkId: string, quantity: number) => void;
  getDrinkById: (id: string) => Drink | undefined;
  getTotalSales: () => number;
  getSalesByDrink: (drinkId: string) => number;
  resetData: () => void;
}

const SalesContext = createContext<SalesContextType | undefined>(undefined);

const INITIAL_DRINKS: Drink[] = [
  {
    id: '1',
    name: 'Gin Tonic',
    basePrice: 6.0,
    maxPrice: 12.0,
    currentPrice: 7.5,
    percentChange: 25,
    totalSold: 0,
    sparklineData: [6.0, 6.2, 6.5, 6.8, 7.2, 7.5, 7.3, 7.5],
  },
  {
    id: '2',
    name: 'Mojito',
    basePrice: 6.5,
    maxPrice: 9.0,
    currentPrice: 5.8,
    percentChange: -11,
    totalSold: 0,
    sparklineData: [6.5, 6.4, 6.3, 6.1, 6.0, 5.9, 5.85, 5.8],
  },
  {
    id: '3',
    name: 'Vodka Shot',
    basePrice: 3.0,
    maxPrice: 6.0,
    currentPrice: 3.0,
    percentChange: 0,
    totalSold: 0,
    sparklineData: [3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0, 3.0],
  },
  {
    id: '4',
    name: 'Margarita',
    basePrice: 7.0,
    maxPrice: 14.0,
    currentPrice: 9.2,
    percentChange: 31,
    totalSold: 0,
    sparklineData: [7.0, 7.5, 8.0, 8.5, 8.8, 9.0, 9.1, 9.2],
  },
  {
    id: '5',
    name: 'Fernet',
    basePrice: 4.5,
    maxPrice: 8.0,
    currentPrice: 5.4,
    percentChange: 20,
    totalSold: 0,
    sparklineData: [4.5, 4.5, 4.6, 4.7, 4.8, 4.9, 5.0, 5.4],
  },
  {
    id: '6',
    name: 'Daiquiri',
    basePrice: 7.5,
    maxPrice: 13.0,
    currentPrice: 8.0,
    percentChange: 7,
    totalSold: 0,
    sparklineData: [7.5, 7.6, 7.7, 7.8, 7.9, 7.95, 8.0, 8.0],
  },
  {
    id: '7',
    name: 'Tequila Sunrise',
    basePrice: 8.0,
    maxPrice: 12.0,
    currentPrice: 6.5,
    percentChange: -19,
    totalSold: 0,
    sparklineData: [8.0, 7.8, 7.6, 7.4, 7.1, 6.8, 6.5, 6.5],
  },
  {
    id: '8',
    name: 'Cosmopolitan',
    basePrice: 8.0,
    maxPrice: 15.0,
    currentPrice: 10.5,
    percentChange: 31,
    totalSold: 0,
    sparklineData: [8.0, 8.5, 9.0, 9.3, 9.8, 10.2, 10.4, 10.5],
  },
];

export function SalesProvider({ children }: { children: React.ReactNode }) {
  const [drinks, setDrinks] = useState<Drink[]>(INITIAL_DRINKS);
  const [sales, setSales] = useState<Sale[]>([]);

  // Load from localStorage
  useEffect(() => {
    const storedDrinks = localStorage.getItem('drinks');
    const storedSales = localStorage.getItem('sales');
    if (storedDrinks) setDrinks(JSON.parse(storedDrinks));
    if (storedSales) setSales(JSON.parse(storedSales));
  }, []);

  // Save to localStorage when drinks or sales change
  useEffect(() => {
    localStorage.setItem('drinks', JSON.stringify(drinks));
  }, [drinks]);

  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [sales]);

  const addSale = (drinkId: string, quantity: number) => {
    const drink = drinks.find(d => d.id === drinkId);
    if (!drink) return;

    const newSale: Sale = {
      id: Math.random().toString(36).substr(2, 9),
      drinkId,
      drinkName: drink.name,
      quantity,
      price: drink.currentPrice,
      total: drink.currentPrice * quantity,
      timestamp: Date.now(),
    };

    setSales(prev => [...prev, newSale]);

    // Update drink totalSold
    setDrinks(prev =>
      prev.map(d =>
        d.id === drinkId
          ? { ...d, totalSold: d.totalSold + quantity }
          : d
      )
    );
  };

  const getDrinkById = (id: string) => drinks.find(d => d.id === id);

  const getTotalSales = () => {
    return sales.reduce((sum, sale) => sum + sale.total, 0);
  };

  const getSalesByDrink = (drinkId: string) => {
    return drinks.find(d => d.id === drinkId)?.totalSold || 0;
  };

  const resetData = () => {
    setDrinks(INITIAL_DRINKS.map(d => ({ ...d, totalSold: 0 })));
    setSales([]);
    localStorage.removeItem('drinks');
    localStorage.removeItem('sales');
  };

  return (
    <SalesContext.Provider value={{ drinks, sales, addSale, getDrinkById, getTotalSales, getSalesByDrink, resetData }}>
      {children}
    </SalesContext.Provider>
  );
}

export function useSales() {
  const context = useContext(SalesContext);
  if (context === undefined) {
    throw new Error('useSales must be used within a SalesProvider');
  }
  return context;
}
