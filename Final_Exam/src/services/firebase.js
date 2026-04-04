import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBewOgLBSzPS7ReS5mmYQ6KqmOu1yzBUcw",
  authDomain: "product-management-23c91.firebaseapp.com",
  projectId: "product-management-23c91",
  storageBucket: "product-management-23c91.firebasestorage.app",
  messagingSenderId: "156652674278",
  appId: "1:156652674278:web:4a4e2267307dfc08466f27",
  measurementId: "G-48BN76EJNK"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);