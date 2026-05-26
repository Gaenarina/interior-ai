// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA51CBw44HcqwB72I448or-0jPVm58ccXI",
  authDomain: "interior-ai-461e9.firebaseapp.com",
  projectId: "interior-ai-461e9",
  storageBucket: "interior-ai-461e9.firebasestorage.app",
  messagingSenderId: "569045898090",
  appId: "1:569045898090:web:6cfb2c869048d740ab4b13",
  measurementId: "G-94DXZZP6ED"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);