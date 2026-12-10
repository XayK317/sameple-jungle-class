// Firebase Configuration for Jungle Cook Project
// Project: junglecook (ID: junglecook-ff7a7)
// Web App: junglecook
// Connected: 2026-12-10

export const firebaseConfig = {
  apiKey: "AIzaSyA5pYOX26qjIfL_1f6-S66ssZ4PVGsoce4",
  authDomain: "junglecook-ff7a7.firebaseapp.com",
  projectId: "junglecook-ff7a7",
  storageBucket: "junglecook-ff7a7.firebasestorage.app",
  messagingSenderId: "803993866600",
  appId: "1:803993866600:web:f2420e09a95d2d11e046dd",
  measurementId: "G-88ZG6D2RDG"
};

// Initialize Firebase
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
