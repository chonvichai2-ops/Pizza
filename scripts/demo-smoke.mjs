// Temporary verification script — runs the real service modules in DEMO MODE
// through Vite's SSR transform, exercising login, register, CRUD and messages.
import { createServer } from 'vite';

const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => (memory.has(k) ? memory.get(k) : null),
  setItem: (k, v) => memory.set(k, String(v)),
  removeItem: (k) => memory.delete(k),
  clear: () => memory.clear(),
};

let passed = 0;
const assert = (cond, label) => {
  if (!cond) throw new Error(`ASSERT FAILED: ${label}`);
  passed += 1;
  console.log(`  ✔ ${label}`);
};

const server = await createServer({
  root: process.cwd(),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const config = await server.ssrLoadModule('/src/firebase/config.js');
  const auth = await server.ssrLoadModule('/src/services/authService.js');
  const db = await server.ssrLoadModule('/src/services/dbService.js');

  const isDemo = config.isDemoMode;
  const projectId = config.app?.options?.projectId || 'n/a';
  console.log(
    `Firebase mode: ${isDemo ? 'DEMO (localStorage backend)' : 'REAL (connected to Firebase)'}`
  );
  console.log(`Project: ${projectId}`);

  if (!isDemo) {
    console.log('\n⚠ Demo-only assertions skipped (real Firebase is active).');
    console.log('Checking Firestore connectivity…');
    try {
      const services = await db.fetchServices();
      console.log(
        `  ✔ SDK read completed — ${services.length} service document(s) returned (may be from cache).`
      );

      // A cache hit can mask a disabled API — probe Firestore over REST for a definitive answer.
      const apiKey = config.app?.options?.apiKey;
      const probeUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/services?key=${apiKey}`;
      let probe = null;
      try {
        probe = await fetch(probeUrl, { signal: AbortSignal.timeout(15000) });
      } catch {
        // network-level failure or timeout; fall through to the SDK diagnostics
      }
      if (probe && probe.ok) {
        console.log('  ✔ REST probe OK — Cloud Firestore API is enabled.');
        console.log('\n✅ Firebase connection verified.');
      } else if (probe) {
        const text = await probe.text();
        if (/has not been used|API has not been|api\.googleapis\.com\/googleapis\/discovery/.test(text)) {
          console.warn('  ✖ The Cloud Firestore API is NOT enabled for this project.');
          console.warn('  → Enable it: Firebase Console → Build → Firestore Database → Create database');
          console.warn(`    or https://console.developers.google.com/apis/api/firestore.googleapis.com/overview?project=${projectId}`);
        } else {
          console.warn(`  ⚠ REST probe returned HTTP ${probe.status} — check Firestore security rules.`);
          console.warn('  → Recommended rules are in the README (Firestore security rules section).');
        }
        process.exitCode = 1;
      } else {
        console.warn('  ⚠ Could not reach the Firestore REST API — check your internet connection.');
        process.exitCode = 1;
      }
    } catch (err) {
      console.warn(`  ✖ Firestore SDK read failed: ${err.message}`);
      console.warn('\n→ Check the Firebase console:');
      console.warn('  1. Firestore Database → Create database (if not done).');
      console.warn('  2. Firestore → Rules → allow public reads (see README rules).');
      process.exitCode = 1;
    }
  } else {
    // --- Auth: admin login ---
    const admin = await auth.login('admin@demo.com', 'admin123');
    assert(admin.email === 'admin@demo.com' && admin.role === 'admin', 'admin@demo.com logs in with admin role');
    assert(admin.password === undefined, 'password is never exposed');

    // --- Seed data reads ---
    const services = await db.fetchServices();
    const products = await db.fetchProducts();
    assert(services.length === 6 && products.length === 6, 'seed data present (6 services, 6 products)');

    // --- CRUD: services ---
    const added = await db.addService({ name: 'Test Service', category: 'Delivery', description: 'x', price: 5, image: '' });
    assert((await db.fetchServices()).length === 7, 'service added');
    await db.updateService(added.id, { name: 'Test Service Updated', price: 7 });
    const updated = (await db.fetchServices()).find((s) => s.id === added.id);
    assert(updated.name === 'Test Service Updated' && Number(updated.price) === 7, 'service updated');
    await db.deleteService(added.id);
    assert((await db.fetchServices()).length === 6, 'service deleted');

    // --- CRUD: products ---
    const target = products[0];
    await db.updateProduct(target.id, { inStock: !target.inStock });
    const toggled = (await db.fetchProducts()).find((x) => x.id === target.id);
    assert(toggled.inStock === !target.inStock, 'product stock toggled');
    await db.updateProduct(target.id, { inStock: target.inStock });
    const addedP = await db.addProduct({ name: 'Test Product', category: 'Sides', description: '', price: 0, image: '', inStock: true });
    assert((await db.fetchProducts()).length === 7, 'product added');
    await db.deleteProduct(addedP.id);
    assert((await db.fetchProducts()).length === 6, 'product deleted');

    // --- Register / duplicate / wrong password ---
    await auth.logout();
    assert((await auth.login('demo@demo.com', 'demo123')).role === 'user', 'normal user role is "user"');
    const reg = await auth.register('New Person', 'new@demo.com', 'secret1');
    assert(reg.email === 'new@demo.com' && reg.role === 'user', 'registration works and auto-logs-in');
    let threw = false;
    try { await auth.register('New Person', 'new@demo.com', 'secret1'); } catch { threw = true; }
    assert(threw, 'duplicate email rejected');
    threw = false;
    try { await auth.login('new@demo.com', 'wrong-password'); } catch { threw = true; }
    assert(threw, 'wrong password rejected');

    // --- Password reset (demo) ---
    await auth.resetPassword('new@demo.com');
    threw = false;
    try { await auth.resetPassword('ghost@demo.com'); } catch { threw = true; }
    assert(threw, 'reset for unknown email rejected');

    // --- Messages ---
    const msg = await db.addMessage({ name: 'Tester', email: 't@t.com', subject: 'Booking', message: 'Table for 2' });
    assert((await db.fetchMessages()).length === 1, 'message added');
    await db.deleteMessage(msg.id);
    assert((await db.fetchMessages()).length === 0, 'message deleted');

    // --- Stats ---
    const stats = await db.getStats();
    assert(stats.services === 6 && stats.products === 6 && stats.messages === 0, 'stats are computed');

    console.log(`\n✅ ALL ${passed} DEMO SMOKE TESTS PASSED`);
  }
} catch (err) {
  console.error('\n❌ SMOKE TEST FAILED:', err);
  process.exitCode = 1;
} finally {
  await server.close();
}
