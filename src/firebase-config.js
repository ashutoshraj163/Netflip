// firebase-config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCNf970bj6RhQYfSIp00OvBeXfExPKnciM",
  authDomain: "netflip-fa0a7.firebaseapp.com",
  projectId: "netflip-fa0a7",
  storageBucket: "netflip-fa0a7.appspot.com", // fixed here
  messagingSenderId: "403092849128",
  appId: "1:403092849128:web:0b07c3209b0dcb2b12245d",
  measurementId: "G-6FTM77FT52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
