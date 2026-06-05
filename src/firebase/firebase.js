import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDdG5hFJ93CSdQlW8BnVGFOg0yohgnca8M",
  authDomain: "hire-helper-9b54d.firebaseapp.com",
  projectId: "hire-helper-9b54d",
  storageBucket: "hire-helper-9b54d.firebasestorage.app",
  messagingSenderId: "364345672026",
  appId: "1:364345672026:web:f60667139cde48305c7363",
  measurementId: "G-W4H4VBSE37"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const githubProvider = new GithubAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);