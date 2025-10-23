import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

/** AUTH HELPERS */
export const signUpWithEmail = (email: string, password: string) =>
  auth().createUserWithEmailAndPassword(email, password);

export const signInWithEmail = (email: string, password: string) =>
  auth().signInWithEmailAndPassword(email, password);

export const signOut = () => auth().signOut();

export const onAuthStateChanged = (cb: (user: FirebaseAuthTypes.User | null) => void) =>
  auth().onAuthStateChanged(cb);

/** FIRESTORE HELPERS (structure: users/{uid}/trips/{tripId}/entries/{entryId}) */
export const userDoc = (uid: string) => firestore().collection('users').doc(uid);
export const tripsCol = (uid: string) => userDoc(uid).collection('trips');
export const entriesCol = (uid: string, tripId: string) => tripsCol(uid).doc(tripId).collection('entries');

// Export Firebase services for direct use
export { auth, firestore };
