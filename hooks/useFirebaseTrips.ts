import { useState, useEffect, useCallback } from 'react';
import { firestore, getUserTripsCollection, getUserEntriesCollection } from '../lib/firebase';
import { Trip, Entry, Currency } from '../types';
import { useFirebaseAuth } from './useFirebaseAuth';

export const useFirebaseTrips = () => {
  const { authState } = useFirebaseAuth();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load trips from Firestore
  const loadTrips = useCallback(async () => {
    if (!authState.user?.uid) {
      setTrips([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      const tripsSnapshot = await tripsCollection.get();
      
      const tripsData: Trip[] = [];
      
      for (const tripDoc of tripsSnapshot.docs) {
        const tripData = tripDoc.data();
        
        // Load entries for this trip
        const entriesCollection = getUserEntriesCollection(authState.user.uid, tripDoc.id);
        const entriesSnapshot = await entriesCollection.get();
        
        const entries: Entry[] = entriesSnapshot.docs.map(entryDoc => ({
          id: entryDoc.id,
          tripId: tripDoc.id,
          name: entryDoc.data().name,
          amount: entryDoc.data().amount,
          currency: entryDoc.data().currency,
          category: entryDoc.data().category,
          createdAt: entryDoc.data().createdAt?.toDate() || new Date(),
          updatedAt: entryDoc.data().updatedAt?.toDate() || new Date(),
        }));

        tripsData.push({
          id: tripDoc.id,
          name: tripData.name,
          entries,
          createdAt: tripData.createdAt?.toDate() || new Date(),
          updatedAt: tripData.updatedAt?.toDate() || new Date(),
        });
      }

      setTrips(tripsData);
    } catch (error) {
      console.error('Error loading trips:', error);
    } finally {
      setIsLoading(false);
    }
  }, [authState.user?.uid]);

  // Load trips when user changes
  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  const addTrip = async (name: string): Promise<string> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      const tripRef = await tripsCollection.add({
        name,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      // Reload trips to get the updated list
      await loadTrips();
      return tripRef.id;
    } catch (error) {
      console.error('Error adding trip:', error);
      throw error;
    }
  };

  const removeTrip = async (tripId: string): Promise<void> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      // Delete all entries first
      const entriesCollection = getUserEntriesCollection(authState.user.uid, tripId);
      const entriesSnapshot = await entriesCollection.get();
      
      const batch = firestore().batch();
      entriesSnapshot.docs.forEach(doc => {
        batch.delete(doc.ref);
      });
      
      // Delete the trip
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      batch.delete(tripsCollection.doc(tripId));
      
      await batch.commit();
      await loadTrips();
    } catch (error) {
      console.error('Error removing trip:', error);
      throw error;
    }
  };

  const updateTripName = async (tripId: string, newName: string): Promise<void> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      await tripsCollection.doc(tripId).update({
        name: newName,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      await loadTrips();
    } catch (error) {
      console.error('Error updating trip name:', error);
      throw error;
    }
  };

  const addEntry = async (tripId: string, name: string, amount: number, currency: Currency, category: string): Promise<string> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      const entriesCollection = getUserEntriesCollection(authState.user.uid, tripId);
      const entryRef = await entriesCollection.add({
        name,
        amount,
        currency,
        category,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      // Update trip's updatedAt timestamp
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      await tripsCollection.doc(tripId).update({
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      await loadTrips();
      return entryRef.id;
    } catch (error) {
      console.error('Error adding entry:', error);
      throw error;
    }
  };

  const updateEntry = async (tripId: string, entryId: string, updates: Partial<Entry>): Promise<void> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      const entriesCollection = getUserEntriesCollection(authState.user.uid, tripId);
      await entriesCollection.doc(entryId).update({
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      // Update trip's updatedAt timestamp
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      await tripsCollection.doc(tripId).update({
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      await loadTrips();
    } catch (error) {
      console.error('Error updating entry:', error);
      throw error;
    }
  };

  const removeEntry = async (tripId: string, entryId: string): Promise<void> => {
    if (!authState.user?.uid) throw new Error('User not authenticated');

    try {
      const entriesCollection = getUserEntriesCollection(authState.user.uid, tripId);
      await entriesCollection.doc(entryId).delete();

      // Update trip's updatedAt timestamp
      const tripsCollection = getUserTripsCollection(authState.user.uid);
      await tripsCollection.doc(tripId).update({
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });

      await loadTrips();
    } catch (error) {
      console.error('Error removing entry:', error);
      throw error;
    }
  };

  const getTripTotal = (tripId: string): { total: number; currency: Currency; entryCount: number } => {
    const trip = trips.find(t => t.id === tripId);
    if (!trip || trip.entries.length === 0) {
      return { total: 0, currency: 'USD', entryCount: 0 };
    }

    const total = trip.entries.reduce((sum, entry) => sum + entry.amount, 0);
    const currency = trip.entries[0]?.currency || 'USD';
    const entryCount = trip.entries.length;

    return { total, currency, entryCount };
  };

  const getExpenseNames = (): string[] => {
    const allEntries = trips.flatMap(trip => trip.entries);
    const uniqueNames = [...new Set(allEntries.map(entry => entry.name))];
    return uniqueNames.sort();
  };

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
    refreshTrips: loadTrips,
  };
};
