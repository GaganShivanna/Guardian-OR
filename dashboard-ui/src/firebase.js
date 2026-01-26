import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDr-V11xXsY83fwZLvxWSP-OYcZJdCivc",
  authDomain: "guardian-or.firebaseapp.com",
  projectId: "guardian-or",
  storageBucket: "guardian-or.firebasestorage.app",
  messagingSenderId: "149362156216",
  appId: "1:149362156216:web:ed842b8c98a4d623b98a4d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
