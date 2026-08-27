# 🍕 Slice of Heaven — Pizzeria Website

A complete restaurant website built with **React (Vite)** and **Firebase** (Auth + Firestore),
including a protected **admin dashboard** with full CRUD for services and products.

## ✨ Features

- **Info pages** — Home, About, Services & Menu, Contact
- **Authentication** — Login, Register, Forgot password (email reset link)
- **Role-based admin dashboard** — only users with an admin email can access `/admin`
- **CRUD operations** — create, read, update and delete **services** and **products**
- **Contact form** — messages are stored in Firestore and shown in the admin dashboard
- **Demo mode** — works out of the box without a Firebase account (data kept in localStorage)

## 🧱 Tech stack

| Layer    | Technology                        |
| -------- | --------------------------------- |
| Frontend | React 18 + React Router 6 + Vite  |
| Backend  | Google Firebase (Auth + Firestore)|

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Demo mode

If the `.env` file does not exist or still contains placeholders (`your-...`),
the app runs in **demo mode** with a mock backend stored in localStorage:

| Role  | Email             | Password  |
| ----- | ----------------- | --------- |
| Admin | `admin@demo.com`  | `admin123`|
| User  | `demo@demo.com`   | `demo123` |

> **Tip:** register an account using `admin@demo.com` to get admin access immediately,
> or use the login page demo hint.

## 🔥 Connecting your Firebase project

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. **Authentication** → *Get started* → enable the **Email/Password** provider.
3. **Firestore Database** → *Create database* (production or test mode).
4. In *Project settings → Your apps* click the web icon (`</>`) to register a web app,
   then copy the SDK config snippet.
5. Copy `.env.example` to `.env` and paste your values:

   ```env
   VITE_FIREBASE_API_KEY=AIza...
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
   VITE_FIREBASE_APP_ID=1:1234567890:web:abc123

   # Comma-separated emails that get the "admin" role.
   VITE_ADMIN_EMAILS=admin@yourdomain.com
   ```

6. Restart the dev server. The app automatically switches from demo mode to Firebase.

> Keep `.env` out of version control (it is already gitignored).

### Firestore security rules (suggested)

Apply these rules so visitors can submit contact messages and admins can manage data:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isAdmin() {
      return request.auth != null
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /users/{uid} {
      allow read: if isAdmin() || request.auth.uid == uid;
      allow create: if request.auth.uid == uid;
      allow update, delete: if isAdmin() || request.auth.uid == uid;
    }

    match /services/{id} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /products/{id} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /messages/{id} {
      allow create: if request.auth != null || request.resource.data.email is string;
      allow read, delete: if isAdmin();
      allow update: if false;
    }
  }
}
```

## 📁 Project structure

```
src/
├── firebase/
│   └── config.js            # Firebase init + demo-mode detection
├── services/
│   ├── authService.js       # login / register / logout / reset (Firebase or demo)
│   ├── dbService.js         # CRUD: services, products, messages, stats
│   └── demoStore.js         # demo-mode data stored in localStorage
├── context/
│   └── AuthContext.jsx      # auth state + isAdmin for the whole app
├── components/
│   ├── Navbar.jsx           # responsive navigation
│   ├── Footer.jsx
│   ├── ProtectedRoute.jsx   # route guard (signed in + admin)
│   ├── ItemCard.jsx         # service/product card (public)
│   ├── ItemForm.jsx         # add/edit form (admin)
│   └── Modal.jsx / Spinner.jsx / ScrollToTop.jsx
└── pages/
    ├── Home.jsx  About.jsx  Services.jsx  Contact.jsx
    ├── Login.jsx  Register.jsx  ForgotPassword.jsx  NotFound.jsx
    └── admin/
        ├── DashboardLayout.jsx
        ├── Dashboard.jsx          # stats overview
        ├── ManageItems.jsx        # CRUD table (services & products)
        └── Messages.jsx           # contact form submissions
```

## 🛠️ Available scripts

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build locally
node scripts/demo-smoke.mjs   # verify demo-mode auth + CRUD logic (no browser needed)
```

## ☁️ Deployment

### GitHub Pages

The project is pre-configured for GitHub Pages:

- `base: '/Pizza/'` in `vite.config.js` (must match your repo name)
- `homepage` + `predeploy`/`deploy` scripts in `package.json`
- `HashRouter` so sub-routes (`/admin`, `/services`, …) work after a refresh
  (GitHub Pages can’t rewrite URLs for an SPA).

```bash
# 1. Push the code to GitHub (first time)
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/chonvichai2-ops/Pizza.git
git push -u origin main

# 2. Deploy the built app to the gh-pages branch
npm run deploy

# 3. Enable Pages (once):
#    GitHub repo → Settings → Pages → Branch: gh-pages → Save
#    → https://chonvichai2-ops.github.io/Pizza/
```

> ⚠️ If the app loads blank after deploying, it is almost always the `base`
> path in `vite.config.js` — it must equal `/<repo-name>/`. Re-run `npm run deploy`
> after changing it.

### Firebase Hosting (alternative)

```bash
npm run build
firebase init hosting   # public directory: dist, SPA: yes
firebase deploy
```
