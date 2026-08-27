// ------------------------------------------------------------------
// Demo-mode data layer.
// When the app runs without a real Firebase project (DEMO MODE) all
// data is kept in localStorage so every feature — auth, admin
// dashboard, CRUD — can be explored before connecting Firebase.
// ------------------------------------------------------------------

const KEYS = {
  services: 'pizza_demo_services',
  products: 'pizza_demo_products',
  users: 'pizza_demo_users',
  messages: 'pizza_demo_messages',
  session: 'pizza_demo_session',
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const seedServices = [
  {
    id: 's1',
    name: 'Dine-In Experience',
    category: 'Restaurant',
    description:
      'Relax in our warm, family-friendly dining room with soft music, candlelight and the smell of wood-fired pizza.',
    price: 0,
    image: '',
  },
  {
    id: 's2',
    name: 'Fast Delivery',
    category: 'Delivery',
    description:
      'Hot pizza at your door in 30 minutes or less, anywhere in the city centre. Free delivery over $25.',
    price: 2.99,
    image: '',
  },
  {
    id: 's3',
    name: 'Catering & Events',
    category: 'Events',
    description:
      'We cater birthdays, weddings and corporate events for groups of 10 to 300. Custom menus available.',
    price: 0,
    image: '',
  },
  {
    id: 's4',
    name: 'Takeaway',
    category: 'Takeaway',
    description:
      'Order online, skip the line and pick up your pizza hot from the pass. Ready in 15 minutes.',
    price: 0,
    image: '',
  },
  {
    id: 's5',
    name: 'Pizza-Making Classes',
    category: 'Classes',
    description:
      'Learn to toss dough like a Neapolitan pizzaiolo. Two-hour hands-on class, tasting included.',
    price: 39,
    image: '',
  },
  {
    id: 's6',
    name: 'Private Parties',
    category: 'Events',
    description:
      'Book our party room for up to 40 guests with a dedicated host, menu tasting and birthday packages.',
    price: 99,
    image: '',
  },
];

const seedProducts = [
  {
    id: 'p1',
    name: 'Margherita',
    category: 'Classic',
    description: 'San Marzano tomatoes, fresh mozzarella, basil and extra-virgin olive oil.',
    price: 12.5,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
    inStock: true,
  },
  {
    id: 'p2',
    name: 'Pepperoni',
    category: 'Meat',
    description: 'Double pepperoni, mozzarella and spicy tomato sauce on a crisp sourdough base.',
    price: 14.9,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',
    inStock: true,
  },
  {
    id: 'p3',
    name: 'BBQ Chicken',
    category: 'Signature',
    description: 'Smoked chicken, smoky BBQ sauce, red onion and cheddar blend.',
    price: 15.9,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    inStock: true,
  },
  {
    id: 'p4',
    name: 'Veggie Supreme',
    category: 'Veggie',
    description: 'Peppers, mushrooms, olives, sweet corn and red onion with a tomato base.',
    price: 13.9,
    image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&q=80',
    inStock: true,
  },
  {
    id: 'p5',
    name: 'Garlic Bread',
    category: 'Sides',
    description: 'Oven-baked ciabatta brushed with garlic butter and sprinkled with herbs.',
    price: 5.5,
    image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=400&q=80',
    inStock: true,
  },
  {
    id: 'p6',
    name: 'Tiramisu',
    category: 'Dessert',
    description: 'Classic Italian tiramisu with mascarpone cream and espresso-soaked savoiardi.',
    price: 6.0,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
    inStock: false,
  },
];

const seedUsers = [
  {
    uid: 'u_admin_demo',
    name: 'Demo Admin',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    uid: 'u_user_demo',
    name: 'Demo User',
    email: 'demo@demo.com',
    password: 'demo123',
    role: 'user',
    createdAt: new Date().toISOString(),
  },
];

/** In-memory store (module level) backed by localStorage. */
export const demoStore = {
  services: load(KEYS.services, seedServices),
  products: load(KEYS.products, seedProducts),
  users: load(KEYS.users, seedUsers),
  messages: load(KEYS.messages, []),
};

export const demoKey = KEYS;

export function persistDemoData(key, value) {
  save(key, value);
}

export function loadDemoSession() {
  return load(KEYS.session, null);
}

export function saveDemoSession(user) {
  save(KEYS.session, user);
}

export function clearDemoSession() {
  localStorage.removeItem(KEYS.session);
}
