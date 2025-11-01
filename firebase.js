import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAOebJpTFSe9m6BVEpAhtIoKEN72Dk6Ew4",
  authDomain: "tiktok-edit-c901f.firebaseapp.com",
  projectId: "tiktok-edit-c901f",
  storageBucket: "tiktok-edit-c901f.firebasestorage.app",
  messagingSenderId: "985847499127",
  appId: "1:985847499127:web:f29d473117f6049901f972",
  measurementId: "G-2SCPQ2N8R4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const signInWithGoogle = () => signInWithPopup(auth, provider);
