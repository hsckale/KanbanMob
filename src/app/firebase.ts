import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { environment } from '../environments/environment';

const config = environment.firebase;
const configured = Object.values(config).every((value) => Boolean(value));
const app = configured ? initializeApp(config) : null;

export const firebaseAuth = app ? getAuth(app) : null;
export const firebaseDb = app ? getFirestore(app) : null;

if (environment.useFirebaseEmulators && firebaseAuth && firebaseDb) {
  connectAuthEmulator(firebaseAuth, 'http://localhost:9099', { disableWarnings: true });
  connectFirestoreEmulator(firebaseDb, 'localhost', 8080);
}
