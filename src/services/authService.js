// ------------------------------------------------------------------
// Authentication service.
// A thin wrapper around Firebase Auth. In DEMO MODE it transparently
// uses a localStorage-backed mock implementation with the same API.
// ------------------------------------------------------------------

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, isDemoMode, adminEmails } from '../firebase/config';
import {
  demoStore,
  demoKey,
  persistDemoData,
  loadDemoSession,
  saveDemoSession,
  clearDemoSession,
} from './demoStore';

export const isDemo = () => isDemoMode;
export const getAdminEmails = () => adminEmails;

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
const isAdminEmail = (email) => adminEmails.includes(normalizeEmail(email));

/* ----------------------------- demo helpers ---------------------------- */

const sessionListeners = [];

function getDemoUser() {
  const session = loadDemoSession();
  if (!session) return null;
  const user = demoStore.users.find((u) => u.uid === session.uid);
  if (!user) return null;
  // Never expose the password to the UI.
  const { uid, name, email, role } = user;
  return { uid, name, email, role };
}

function notifySessionListeners() {
  const user = getDemoUser();
  sessionListeners.forEach((callback) => callback(user));
}

/* --------------------------- firebase helpers -------------------------- */

async function getFirebaseRole(fbUser) {
  try {
    const ref = doc(db, 'users', fbUser.uid);
    let snapshot = await getDoc(ref);
    if (!snapshot.exists()) {
      const role = isAdminEmail(fbUser.email) ? 'admin' : 'user';
      await setDoc(ref, {
        name: fbUser.displayName || fbUser.email,
        email: fbUser.email,
        role,
        createdAt: serverTimestamp(),
      });
      return role;
    }
    return snapshot.data().role || 'user';
  } catch {
    return 'user';
  }
}

/* ------------------------------- exported ------------------------------ */

/** Subscribe to auth changes. Returns an unsubscribe function. */
export function onAuthStateChange(callback) {
  if (!isDemoMode) {
    return onAuthStateChanged(auth, (fbUser) => {
      if (!fbUser) return callback(null);
      getFirebaseRole(fbUser).then((role) =>
        callback({
          uid: fbUser.uid,
          name: fbUser.displayName || fbUser.email,
          email: fbUser.email,
          role,
        })
      );
    });
  }

  sessionListeners.push(callback);
  callback(getDemoUser());
  return () => {
    const index = sessionListeners.indexOf(callback);
    if (index > -1) sessionListeners.splice(index, 1);
  };
}

/** Sign in with email + password. */
export async function login(email, password) {
  if (!isDemoMode) {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return credential.user;
  }

  const normalized = normalizeEmail(email);
  const user = demoStore.users.find((u) => u.email === normalized);
  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }
  saveDemoSession({ uid: user.uid });
  notifySessionListeners();
  return getDemoUser();
}

/** Create a new account and sign the user in. */
export async function register(name, email, password) {
  if (!isDemoMode) {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    const role = isAdminEmail(email) ? 'admin' : 'user';
    await setDoc(doc(db, 'users', credential.user.uid), {
      name: String(name).trim(),
      email: normalizeEmail(email),
      role,
      createdAt: serverTimestamp(),
    });
    return credential.user;
  }

  const normalized = normalizeEmail(email);
  if (demoStore.users.some((u) => u.email === normalized)) {
    throw new Error('An account with this email already exists.');
  }
  const user = {
    uid: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    name: String(name).trim(),
    email: normalized,
    password,
    role: isAdminEmail(normalized) ? 'admin' : 'user',
    createdAt: new Date().toISOString(),
  };
  demoStore.users.push(user);
  persistDemoData(demoKey.users, demoStore.users);
  saveDemoSession({ uid: user.uid });
  notifySessionListeners();
  return getDemoUser();
}

/** Sign the current user out. */
export async function logout() {
  if (!isDemoMode) {
    await signOut(auth);
    return;
  }
  clearDemoSession();
  notifySessionListeners();
}

/** Send a password reset email. */
export async function resetPassword(email) {
  if (!isDemoMode) {
    await sendPasswordResetEmail(auth, email);
    return;
  }
  const normalized = normalizeEmail(email);
  if (!demoStore.users.some((u) => u.email === normalized)) {
    throw new Error('No account found with that email address.');
  }
  // Simulate the reset email. In demo mode the password stays the same.
}
