// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API,
  authDomain: "tummytime-5c852.firebaseapp.com",
  projectId: "tummytime-5c852",
  storageBucket: "tummytime-5c852.firebasestorage.app",
  messagingSenderId: "84790283711",
  appId: "1:84790283711:web:710c080a24497121e7650a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export {app,auth};