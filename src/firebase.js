// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD2DQP8YAfujx6wB5OtAMCxtrw_zjBdNhQ",
    authDomain: "jessica-portfolio-3bc8e.firebaseapp.com",
    projectId: "jessica-portfolio-3bc8e",
    storageBucket: "jessica-portfolio-3bc8e.firebasestorage.app",
    messagingSenderId: "41114497482",
    appId: "1:41114497482:web:577d13ac6288f268911f33",
    measurementId: "G-T5SQS3MWHM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);