import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyCb6cA53rf_MKoa1Mz1eiaBSq0VYznNPkU",
  authDomain: "todolist-edc22.firebaseapp.com",
  projectId: "todolist-edc22",
  storageBucket: "todolist-edc22.firebasestorage.app",
  messagingSenderId: "776209836153",
  appId: "1:776209836153:web:57545048e03859003c8ca8",
  measurementId: "G-HMRV3PDXQP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
