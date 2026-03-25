import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ─────────────────────────────────────────────────────────────────────────────
// 🔥 FIREBASE CONFIGURATION
//
// Steps to get your config:
//   1. Go to https://console.firebase.google.com
//   2. Create a project (or open an existing one)
//   3. Click ⚙️ Project Settings → "Your apps" → Web app (</>)
//   4. Register the app and copy the firebaseConfig object below
//   5. Enable Firestore: Build → Firestore Database → Create database
//
// Replace EVERY value below with your actual Firebase project values.
// ─────────────────────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey: "AIzaSyBSz-2ok9Mx4fNI6lSyfoUgE9tKiMQPy0k",
  authDomain: "feedback-hub-55699.firebaseapp.com",
  projectId: "feedback-hub-55699",
  storageBucket: "feedback-hub-55699.firebasestorage.app",
  messagingSenderId: "507397260911",
  appId: "1:507397260911:web:290ddfcad70cb97a47af9a",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
