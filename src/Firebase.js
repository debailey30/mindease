// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBlX-V51vv3hOyJBzICdbGTrzUfXnkO_Ok",
  authDomain: "mind3ase.firebaseapp.com",
  projectId: "mind3ase",
  storageBucket: "mind3ase.firebasestorage.app",
  messagingSenderId: "740681664246",
  appId: "1:740681664246:web:4a36a7a0fd5deff0284ed7",
  measurementId: "G-0KF1HC6714"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);