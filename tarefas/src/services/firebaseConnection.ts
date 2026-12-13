import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDPOqCnYFNtEKl-DKotF8f87OgAGh13x1g",
  authDomain: "tarefasplus-293f4.firebaseapp.com",
  projectId: "tarefasplus-293f4",
  storageBucket: "tarefasplus-293f4.firebasestorage.app",
  messagingSenderId: "940120474806",
  appId: "1:940120474806:web:2fe7e89287e8b9c8629217"
};


const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore(firebaseApp)

export { db }