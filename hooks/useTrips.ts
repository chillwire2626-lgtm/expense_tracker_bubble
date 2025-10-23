import { useState, useEffect, useCallback } from 'react';
import { Trip, Entry, Currency } from '../types';
import { Storage } from '../lib/storage';
import { uniqueId, getTripTotal, debounce } from '../lib/utils';

export const useTrips = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Debounced save function
  const debouncedSave = useCallback(
    debounce(async (tripsToSave: Trip[]) => {
      await Storage.setTrips(tripsToSave);
    }, 500),
    []
  );

  useEffect(() => {
    loadTrips();
  }, []);

  useEffect(() => {
    if (trips.length > 0) {
      debouncedSave(trips);
    }
  }, [trips, debouncedSave]);

  const loadTrips = async () => {
    try {
      setIsLoading(true);
      const savedTrips = await Storage.getTrips();
      
      if (savedTrips && Array.isArray(savedTrips)) {
        // Convert date strings back to Date objects
        const tripsWithDates = savedTrips.map(trip => ({
          ...trip,
          createdAt: new Date(trip.createdAt),
          updatedAt: new Date(trip.updatedAt),
          entries: trip.entries.map((entry: any) => ({
            ...entry,
            createdAt: new Date(entry.createdAt),
            updatedAt: new Date(entry.updatedAt),
          })),
        }));
        setTrips(tripsWithDates);
      } else {
        // Seed with sample data on first run
        const sampleTrips = createSampleTrips();
        setTrips(sampleTrips);
      }
    } catch (error) {
      console.error('Error loading trips:', error);
      setTrips([]);
    } finally {
      setIsLoading(false);
    }
  };

  const createSampleTrips = (): Trip[] => {
    const now = new Date();
    return [
      {
        id: uniqueId(),
        name: 'Weekend Getaway',
        entries: [
          {
            id: uniqueId(),
            tripId: '',
            name: 'Hotel',
            amount: 150,
            currency: 'USD',
            category: 'Accommodation',
            createdAt: now,
            updatedAt: now,
          },
          {
            id: uniqueId(),
            tripId: '',
            name: 'Dinner',
            amount: 45,
            currency: 'USD',
            category: 'Food',
            createdAt: now,
            updatedAt: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
      },
      {
        id: uniqueId(),
        name: 'Business Trip',
        entries: [
          {
            id: uniqueId(),
            tripId: '',
            name: 'Flight',
            amount: 320,
            currency: 'USD',
            category: 'Transport',
            createdAt: now,
            updatedAt: now,
          },
          {
            id: uniqueId(),
            tripId: '',
            name: 'Taxi',
            amount: 25,
            currency: 'USD',
            category: 'Transport',
            createdAt: now,
            updatedAt: now,
          },
        ],
        createdAt: now,
        updatedAt: now,
      },
    ];
  };

  const addTrip = useCallback((name: string): Trip => {
    const newTrip: Trip = {
      id: uniqueId(),
      name,
      entries: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTrips(prev => [...prev, newTrip]);
    return newTrip;
  }, []);

  const removeTrip = useCallback((tripId: string) => {
    setTrips(prev => prev.filter(trip => trip.id !== tripId));
  }, []);

  const updateTripName = useCallback((tripId: string, newName: string) => {
    setTrips(prev =>
      prev.map(trip =>
        trip.id === tripId
          ? { ...trip, name: newName, updatedAt: new Date() }
          : trip
      )
    );
  }, []);

  const addEntry = useCallback((
    tripId: string,
    name: string,
    amount: number,
    currency: Currency = 'USD',
    category: string = 'Other'
  ): Entry => {
    const newEntry: Entry = {
      id: uniqueId(),
      tripId,
      name,
      amount,
      currency,
      category,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTrips(prev =>
      prev.map(trip =>
        trip.id === tripId
          ? {
              ...trip,
              entries: [...trip.entries, newEntry],
              updatedAt: new Date(),
            }
          : trip
      )
    );

    return newEntry;
  }, []);

  const updateEntry = useCallback((
    tripId: string,
    entryId: string,
    updates: Partial<Omit<Entry, 'id' | 'tripId' | 'createdAt'>>
  ) => {
    setTrips(prev =>
      prev.map(trip =>
        trip.id === tripId
          ? {
              ...trip,
              entries: trip.entries.map(entry =>
                entry.id === entryId
                  ? { ...entry, ...updates, updatedAt: new Date() }
                  : entry
              ),
              updatedAt: new Date(),
            }
          : trip
      )
    );
  }, []);

  const removeEntry = useCallback((tripId: string, entryId: string) => {
    setTrips(prev =>
      prev.map(trip =>
        trip.id === tripId
          ? {
              ...trip,
              entries: trip.entries.filter(entry => entry.id !== entryId),
              updatedAt: new Date(),
            }
          : trip
      )
    );
  }, []);

  const getTripTotal = useCallback((tripId: string): number => {
    const trip = trips.find(t => t.id === tripId);
    return trip ? trip.entries.reduce((total, entry) => total + entry.amount, 0) : 0;
  }, [trips]);

  const getExpenseNames = useCallback((): string[] => {
    const names = new Set<string>();
    trips.forEach(trip => {
      trip.entries.forEach(entry => {
        names.add(entry.name);
      });
    });
    return Array.from(names);
  }, [trips]);

  const getTripById = useCallback((tripId: string): Trip | undefined => {
    return trips.find(trip => trip.id === tripId);
  }, [trips]);

  return {
    trips,
    isLoading,
    addTrip,
    removeTrip,
    updateTripName,
    addEntry,
    updateEntry,
    removeEntry,
    getTripTotal,
    getExpenseNames,
    getTripById,
  };
};
