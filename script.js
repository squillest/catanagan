import {
    signInPlayer
} from "./firebase.js";

// Connect to Firebase and sign in anonymously
signInPlayer()
    .then(player => {
        console.log("Connected to Firebase!");
        console.log("Player ID:", player.uid);
    })
    .catch(error => {
        console.error("Firebase connection failed:", error);
    });
