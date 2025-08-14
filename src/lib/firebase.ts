// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "synergyed-twdd0",
  "appId": "1:120135692234:web:4751b1c2dc37e7aa542933",
  "storageBucket": "synergyed-twdd0.firebasestorage.app",
  "apiKey": "AIzaSyAQEA7lwjl5SHnryfrEOTRTXQQkKlSpY60",
  "authDomain": "synergyed-twdd0.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "120135692234"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };
