// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDbP9U16Fz88r7ioxtQyJ83L3jHnQe4gYk",
  authDomain: "bigasan-a668c.firebaseapp.com",
  projectId: "bigasan-a668c",
  storageBucket: "bigasan-a668c.firebasestorage.app",
  messagingSenderId: "888454019884",
  appId: "1:888454019884:web:019dc4e4d1a992d2ee0a89",
  measurementId: "G-GZ93ZVCD7V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
