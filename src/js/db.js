import { db } from './firebase-config.js';
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

// Save or Update User Profile
export async function saveUserProfile(user) {
    if (!user) return;

    const userRef = doc(db, "users", user.uid);
    try {
        await setDoc(userRef, {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            lastLogin: serverTimestamp(),
            // Only set createdAt if it doesn't await exist (using merge: true would be safer but setDoc acts as upsert unless merge is specified, to preserve existing fields we use { merge: true })
        }, { merge: true });
        console.log("User profile saved to Firestore.");
    } catch (error) {
        console.error("Error saving user profile:", error);
    }
}

// Get User Profile
export async function getUserProfile(userId) {
    const userRef = doc(db, "users", userId);
    try {
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            console.log("No such document!");
            return null;
        }
    } catch (error) {
        console.error("Error getting user profile:", error);
        return null;
    }
}
