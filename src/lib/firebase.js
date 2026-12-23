import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDACAqLGX1IOGZ4puPx5D0Y0YL-dTLkOKI',
  authDomain: 'landing-page-1e361.firebaseapp.com',
  projectId: 'landing-page-1e361',
  storageBucket: 'landing-page-1e361.firebasestorage.app',
  messagingSenderId: '1071155485020',
  appId: '1:1071155485020:web:dbfc13a3f07a1580fb8999',
  measurementId: 'G-FEJMTRL8VV',
};

const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
export const db = getFirestore(app);
