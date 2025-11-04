// Import the functions you need from the SDKs you need
// DO NOT SHARE FIRBASE CONFIG ONLINE.





import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";  
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBulocbIMB0lhfsBZ4uvRAYMGfjr4sNwNY",
  authDomain: "simple-firebase-auth-36c6c.firebaseapp.com",
  projectId: "simple-firebase-auth-36c6c",
  storageBucket: "simple-firebase-auth-36c6c.firebasestorage.app",
  messagingSenderId: "1078001661781",
  appId: "1:1078001661781:web:c5fd469fd1d04a887ee1dc",
  measurementId: "G-E3MMZ8HC1W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// initialize firebase authentication and get a reference to the service
const auth = getAuth(app);

export default auth;