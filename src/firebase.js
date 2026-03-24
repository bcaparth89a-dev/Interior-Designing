// firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Firebase config FIRST
const firebaseConfig = {
  apiKey: "AIzaSyD64Yfl4ewW0e9fG2Jna5HIs5sqKQXaKVo",
  authDomain: "static-website-d8216.firebaseapp.com",
  projectId: "static-website-d8216",
  storageBucket: "static-website-d8216.appspot.com",
  messagingSenderId: "120207332783",
  appId: "1:120207332783:web:cac2c33008a38faea38b5a",
};

// ✅ Initialize Firebase ONLY ONCE
const app = initializeApp(firebaseConfig);

// ✅ Export Firestore DB
export const db = getFirestore(app);