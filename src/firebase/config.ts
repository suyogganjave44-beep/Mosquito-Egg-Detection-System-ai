import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAXRTCTy_MQpHI5NSXlehja-sEmKt-8D48",
  authDomain: "mosquito-guard-883e1.firebaseapp.com",
  projectId: "mosquito-guard-883e1",
  storageBucket: "mosquito-guard-883e1.firebasestorage.app",
  messagingSenderId: "625788070157",
  appId: "1:625788070157:web:afaf4821ffe16c273b2844"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, "ai-studio-d9774195-3cd2-4691-9795-f2c32abb5c83");
export const storage = getStorage(app);
