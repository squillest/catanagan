
/*
 * Board Game Marina - Firebase Connection
 * Firebase project: boardgamemarina
 */

// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getDatabase
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

import {
    getAuth,
    signInAnonymously,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBjpqPs2EFzFbXiIW_FT0FPFjRmM6Ta2tY",
    authDomain: "boardgamemarina.firebaseapp.com",
    databaseURL: "https://boardgamemarina-default-rtdb.firebaseio.com",
    projectId: "boardgamemarina",
    storageBucket: "boardgamemarina.firebasestorage.app",
    messagingSenderId: "175035190287",
    appId: "1:175035190287:web:e19e6a99a462262af9677a",
    measurementId: "G-XEDJY29336"
};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Realtime Database
export const database = getDatabase(app);

// Initialize Authentication
export const auth = getAuth(app);


// Sign in a player anonymously
export async function signInPlayer() {
    try {
        // Reuse an existing authenticated session
        if (auth.currentUser) {
            return auth.currentUser;
        }

        const result = await signInAnonymously(auth);

        console.log("Firebase player authenticated:", result.user.uid);

        return result.user;

    } catch (error) {
        console.error("Player authentication failed:", error);
        throw error;
    }
}


// Get the current player
export function getPlayer() {
    return auth.currentUser;
}


// Listen for authentication changes
export function onPlayerChanged(callback) {
    return onAuthStateChanged(auth, callback);
}
