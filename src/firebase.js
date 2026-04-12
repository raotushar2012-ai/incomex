import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB7DNKNZHi_d-RkzIB3nepMan9onI4Ll14",
  authDomain: "incomex-35422.firebaseapp.com",
  projectId: "incomex-35422",
  storageBucket: "incomex-35422.firebasestorage.app",
  messagingSenderId: "29579090618",
  appId: "1:29579090618:web:58ad773af4b8d5c04c8083",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);