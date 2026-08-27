// ------------------------------------------------------------------
// Firestore data service (CRUD).
// All CRUD for services, products and contact messages goes through
// this file. In DEMO MODE the same functions operate on the mock
// store so the UI code never needs to know which backend is active.
// ------------------------------------------------------------------

import { db, isDemoMode } from '../firebase/config';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { demoStore, demoKey, persistDemoData } from './demoStore';

const COLLECTIONS = {
  services: 'services',
  products: 'products',
  messages: 'messages',
};

/* --------------------------- firebase helpers -------------------------- */

function toItem(snapshot) {
  return { id: snapshot.id, ...snapshot.data() };
}

async function fetchFirebase(collectionName) {
  const q = query(collection(db, collectionName), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(toItem);
}

async function addFirebase(collectionName, data) {
  const ref = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, ...data };
}

async function updateFirebase(collectionName, id, data) {
  await updateDoc(doc(db, collectionName, id), data);
  return { id, ...data };
}

async function deleteFirebase(collectionName, id) {
  await deleteDoc(doc(db, collectionName, id));
}

/* ------------------------------- services ------------------------------ */

export async function fetchServices() {
  if (!isDemoMode) return fetchFirebase(COLLECTIONS.services);
  return [...demoStore.services];
}

export async function addService(data) {
  if (!isDemoMode) return addFirebase(COLLECTIONS.services, data);
  const item = { id: `s_${Date.now().toString(36)}`, ...data };
  demoStore.services.unshift(item);
  persistDemoData(demoKey.services, demoStore.services);
  return item;
}

export async function updateService(id, data) {
  if (!isDemoMode) return updateFirebase(COLLECTIONS.services, id, data);
  const index = demoStore.services.findIndex((s) => s.id === id);
  if (index === -1) throw new Error('Service not found.');
  demoStore.services[index] = { ...demoStore.services[index], ...data, id };
  persistDemoData(demoKey.services, demoStore.services);
  return demoStore.services[index];
}

export async function deleteService(id) {
  if (!isDemoMode) return deleteFirebase(COLLECTIONS.services, id);
  demoStore.services = demoStore.services.filter((s) => s.id !== id);
  persistDemoData(demoKey.services, demoStore.services);
}

/* ------------------------------- products ------------------------------ */

export async function fetchProducts() {
  if (!isDemoMode) return fetchFirebase(COLLECTIONS.products);
  return [...demoStore.products];
}

export async function addProduct(data) {
  if (!isDemoMode) return addFirebase(COLLECTIONS.products, data);
  const item = { id: `p_${Date.now().toString(36)}`, ...data };
  demoStore.products.unshift(item);
  persistDemoData(demoKey.products, demoStore.products);
  return item;
}

export async function updateProduct(id, data) {
  if (!isDemoMode) return updateFirebase(COLLECTIONS.products, id, data);
  const index = demoStore.products.findIndex((p) => p.id === id);
  if (index === -1) throw new Error('Product not found.');
  demoStore.products[index] = { ...demoStore.products[index], ...data, id };
  persistDemoData(demoKey.products, demoStore.products);
  return demoStore.products[index];
}

export async function deleteProduct(id) {
  if (!isDemoMode) return deleteFirebase(COLLECTIONS.products, id);
  demoStore.products = demoStore.products.filter((p) => p.id !== id);
  persistDemoData(demoKey.products, demoStore.products);
}

/* ------------------------------- messages ------------------------------ */

export async function addMessage(data) {
  if (!isDemoMode) return addFirebase(COLLECTIONS.messages, data);
  const item = {
    id: `m_${Date.now().toString(36)}`,
    ...data,
    createdAt: new Date().toISOString(),
  };
  demoStore.messages.unshift(item);
  persistDemoData(demoKey.messages, demoStore.messages);
  return item;
}

export async function fetchMessages() {
  if (!isDemoMode) return fetchFirebase(COLLECTIONS.messages);
  return [...demoStore.messages];
}

export async function deleteMessage(id) {
  if (!isDemoMode) return deleteFirebase(COLLECTIONS.messages, id);
  demoStore.messages = demoStore.messages.filter((m) => m.id !== id);
  persistDemoData(demoKey.messages, demoStore.messages);
}

/* -------------------------------- stats -------------------------------- */

export async function getStats() {
  const [services, products, messages] = await Promise.all([
    fetchServices(),
    fetchProducts(),
    fetchMessages(),
  ]);
  const inStock = products.filter((p) => p.inStock).length;
  return { services: services.length, products: products.length, messages: messages.length, inStock };
}
