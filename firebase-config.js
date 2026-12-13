import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = { apiKey: "AIzaSyCMnXpya24Y9AG8M4duqt9t0L8LlmgwBRQ", authDomain: "noor-app-bb652.firebaseapp.com", projectId: "noor-app-bb652", storageBucket: "noor-app-bb652.firebasestorage.app", messagingSenderId: "1027286863097", appId: "1:1027286863097:web:1cb8e1870a8dd567efa628", measurementId: "G-DEBQM0RFVK" };
export const app = initializeApp(firebaseConfig); export const auth = getAuth(app); export const db = getFirestore(app);
