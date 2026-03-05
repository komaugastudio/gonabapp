import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getMessaging } from 'firebase/messaging';
import { getDatabase } from 'firebase/database';

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyADeE78Dv1AMNsDXuvEkj0oU-Fh2M0Jsa4",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "gonab-app.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "gonab-app",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "gonab-app.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "260585496864",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:260585496864:web:3dc151ae2c2a95379bb745",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-S34JW64LYN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Firebase Cloud Messaging
let messaging;
try {
  messaging = getMessaging(app);
} catch (error) {
  console.warn('Firebase Cloud Messaging not available:', error);
}

// Initialize Firebase Realtime Database (optional)
// export const database = getDatabase(app);

// Export Firebase services
export { app };
export default messaging;
