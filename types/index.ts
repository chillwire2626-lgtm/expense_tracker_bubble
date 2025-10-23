export interface Trip {
  id: string;
  name: string;
  entries: Entry[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Entry {
  id: string;
  tripId: string;
  name: string;
  amount: number;
  currency: Currency;
  category: string;
  createdAt: Date;
  updatedAt: Date;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

export interface GradientPair {
  start: string;
  end: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  // Firebase specific fields
  uid?: string; // Firebase UID
  displayName?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface TripTotal {
  tripId: string;
  total: number;
  currency: Currency;
  entryCount: number;
}
