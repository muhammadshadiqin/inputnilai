// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvnI3BzTxzMzLYvu3YTwpkLqzh0BCGSVg",
  authDomain: "aplikasi-nilai-mahasiswa-f7fdd.firebaseapp.com",
  projectId: "aplikasi-nilai-mahasiswa-f7fdd",
  storageBucket: "aplikasi-nilai-mahasiswa-f7fdd.firebasestorage.app",
  messagingSenderId: "468084013195",
  appId: "1:468084013195:web:94582c3126fb27ad78fc8e",
  measurementId: "G-7QYQX6C9FG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// Export db untuk digunakan di file lain
export { db };