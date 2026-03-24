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
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
