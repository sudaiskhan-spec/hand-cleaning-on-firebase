// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDa4YRQAdpfqXla3rxm19yBa4L8379Hg48",
  authDomain: "next-gen-f01ba.firebaseapp.com",
  databaseURL: "https://next-gen-f01ba-default-rtdb.firebaseio.com",
  projectId: "next-gen-f01ba",
  storageBucket: "next-gen-f01ba.firebasestorage.app",
  messagingSenderId: "1007678380717",
  appId: "1:1007678380717:web:dbf1e568420f428ee24424",
  measurementId: "G-GC1PSM8WCL"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);