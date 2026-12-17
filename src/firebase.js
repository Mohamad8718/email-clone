// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyANqWXQP8n3-mtskb5RUfcHpZUOr7-aUjg",
  authDomain: "clone-3bade.firebaseapp.com",
  projectId: "clone-3bade",
  storageBucket: "clone-3bade.firebasestorage.app",
  messagingSenderId: "87750467451",
  appId: "1:87750467451:web:4cdbd193ebb43c3eaf27de",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();
