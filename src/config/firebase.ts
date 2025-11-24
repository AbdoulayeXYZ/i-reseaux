// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDBfo5C6StmqC9D8w22kjtiyaAS4fah0Y4",
    authDomain: "i-ticket-4357f.firebaseapp.com",
    projectId: "i-ticket-4357f",
    storageBucket: "i-ticket-4357f.firebasestorage.app",
    messagingSenderId: "915189145552",
    appId: "1:915189145552:web:3032bc1fa0dfcf36c963d5",
    measurementId: "G-Z42KDZDHJL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);

// Export app for other uses
export default app;
