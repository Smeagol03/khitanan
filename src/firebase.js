import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
const firebaseConfig = {
  apiKey: "AIzaSyDX5rMmG6qV5YPSgb4NnLy41bwJJWXn2Uw",
  authDomain: "wedding-8c2cb.firebaseapp.com",
  databaseURL:
    "https://wedding-8c2cb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "wedding-8c2cb",
  storageBucket: "wedding-8c2cb.firebasestorage.app",
  messagingSenderId: "660285788537",
  appId: "1:660285788537:web:092bf840c7c1ef77b79fa8",
  measurementId: "G-ZHV7VLY0YW",
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
