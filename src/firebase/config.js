// ------------------------------------------------------------------
// Firebase configuration.
// Values are read from environment variables defined in the ".env"
// file (see .env.example). When values are missing or still hold
// placeholders like "your-...", the app automatically runs in DEMO
// MODE using a mock backend stored in localStorage.
// ------------------------------------------------------------------

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const isConfigured = Object.values(firebaseConfig).every(
  (value) => Boolean(value) && !String(value).startsWith('your-')
);

/** True when the app runs without a real Firebase project. */
export const isDemoMode = !isConfigured;

/** Emails that are allowed to access the admin dashboard. */
export const adminEmails = (import.meta.env.VITE_ADMIN_EMAILS || 'admin@demo.com')
  .split(',')
  .map((email) => String(email).trim().toLowerCase())
  .filter(Boolean);

export let app = null;
export let auth = null;
export let db = null;
export let analytics = null;

if (isConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);

  // Analytics is optional — never block the app if it fails (e.g. SSR, blockers).
  if (firebaseConfig.measurementId && typeof window !== 'undefined') {
    try {
      analytics = getAnalytics(app);
    } catch {
      analytics = null;
    }
  }
}
