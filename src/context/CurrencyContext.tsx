import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type CurrencyCode = 'USD' | 'NGN' | 'GHS' | 'EUR' | 'GBP' | 'ZAR' | 'KES';

interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  rate: number; // Rate relative to USD
  label: string;
}

const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'US Dollar' },
  NGN: { code: 'NGN', symbol: '₦', rate: 1550, label: 'Nigerian Naira' },
  GHS: { code: 'GHS', symbol: 'GH₵', rate: 16.2, label: 'Ghanaian Cedi' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.94, label: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'British Pound' },
  ZAR: { code: 'ZAR', symbol: 'R', rate: 18.2, label: 'South African Rand' },
  KES: { code: 'KES', symbol: 'KSh', rate: 129, label: 'Kenyan Shilling' },
};

interface CurrencyContextType {
  currency: CurrencyInfo;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (priceInUSD: number) => string;
  convertPrice: (priceInUSD: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>(() => {
    const saved = localStorage.getItem('currency');
    return (saved as CurrencyCode) || 'USD';
  });

  useEffect(() => {
    localStorage.setItem('currency', currencyCode);
  }, [currencyCode]);

  const currency = CURRENCIES[currencyCode];

  const convertPrice = (priceInUSD: number) => {
    return priceInUSD * currency.rate;
  };

  const formatPrice = (priceInUSD: number) => {
    const converted = convertPrice(priceInUSD);
    return `${currency.symbol}${converted.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: ['USD', 'EUR', 'GBP'].includes(currencyCode) ? 2 : 0,
    })}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: setCurrencyCode, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within a CurrencyProvider');
  return context;
}
