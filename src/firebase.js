// frontend/src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// NAYA, ZAROORI IMPORT: Firebase Storage ko import karein
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAsmFyRxlsgH7DwAxP25SArR4GsXNym6_s",
  authDomain: "skill-based-freelancing-2bc0f.firebaseapp.com",
  projectId: "skill-based-freelancing-2bc0f",
  // YEH LINE SABSE ZAROORI HAI: ".appspot.com" add karna zaroori hai
  storageBucket: "gs://skill-based-freelancing-2bc0f.firebasestorage.app", 
  messagingSenderId: "482370696546",
  appId: "1:482370696546:web:468059bf46e0343019683b",
  measurementId: "G-BXE1FFP061"
};

const app = initializeApp(firebaseConfig);

// Auth aur Storage, dono ko export karein
export const auth = getAuth(app);
export const storage = getStorage(app);