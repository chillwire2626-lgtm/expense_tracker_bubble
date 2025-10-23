import { Trip, Entry, Currency } from '../types';

export const formatCurrency = (amount: number, currency: Currency = 'USD'): string => {
  const formatters: Record<Currency, Intl.NumberFormat> = {
    USD: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
    EUR: new Intl.NumberFormat('en-EU', { style: 'currency', currency: 'EUR' }),
    GBP: new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }),
    INR: new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }),
  };

  return formatters[currency].format(amount);
};

export const uniqueId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const getTripTotal = (trip: Trip): number => {
  return trip.entries.reduce((total, entry) => total + entry.amount, 0);
};

export const getExpenseNames = (trips: Trip[]): string[] => {
  const names = new Set<string>();
  trips.forEach(trip => {
    trip.entries.forEach(entry => {
      names.add(entry.name);
    });
  });
  return Array.from(names);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

export const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
