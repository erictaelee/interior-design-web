import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD7V1OtFbH1eVN8eW1qDwEu6pBoFC08uyg",
  authDomain: "interiordesign-68283.firebaseapp.com",
  projectId: "interiordesign-68283",
  storageBucket: "interiordesign-68283.firebasestorage.app",
  messagingSenderId: "91124972082",
  appId: "1:91124972082:web:9b6b1164662d1c94cd9a2b",
  measurementId: "G-0BBJYD567Y"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
