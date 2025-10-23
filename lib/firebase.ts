import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Firebase is automatically initialized with @react-native-firebase/app
// The google-services.json file provides the configuration

// Export Firebase services
export { auth, firestore };

// Helper function to get current user
export const getCurrentUser = () => {
  return auth().currentUser;
};

// Helper function to get user's trips collection
export const getUserTripsCollection = (userId: string) => {
  return firestore().collection('users').doc(userId).collection('trips');
};

// Helper function to get user's entries collection for a specific trip
export const getUserEntriesCollection = (userId: string, tripId: string) => {
  return firestore().collection('users').doc(userId).collection('trips').doc(tripId).collection('entries');
};
