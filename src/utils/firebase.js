/**
 * Firebase Configuration
 * Real-time database for cross-device synchronization
 */

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, onValue, off } from 'firebase/database';

// Firebase configuration
// IMPORTANT: Replace with your own Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAExYoDkTSKZfBcTDT_ejjfUKrHYpohrY8",
  authDomain: "retro-quiz-battle.firebaseapp.com",
  databaseURL: "https://retro-quiz-battle-default-rtdb.firebaseio.com",
  projectId: "retro-quiz-battle",
  storageBucket: "retro-quiz-battle.firebasestorage.app",
  messagingSenderId: "479747343943",
  appId: "1:479747343943:web:f372985b57de959656d362"
};

// Initialize Firebase
let app;
let database;

try {
  app = initializeApp(firebaseConfig);
  database = getDatabase(app);
} catch (error) {
  console.error("Firebase initialization error:", error);
}

/**
 * Save game state to Firebase
 */
export const saveStateToFirebase = async (gameId, state) => {
  if (!database) {
    console.warn("Firebase not initialized, falling back to localStorage");
    return false;
  }

  try {
    const gameRef = ref(database, `games/${gameId}`);
    await set(gameRef, {
      ...state,
      lastUpdate: Date.now()
    });
    return true;
  } catch (error) {
    console.error("Error saving to Firebase:", error);
    return false;
  }
};

/**
 * Subscribe to game state changes
 */
export const subscribeToGameState = (gameId, callback) => {
  if (!database) {
    console.warn("Firebase not initialized");
    return () => {};
  }

  const gameRef = ref(database, `games/${gameId}`);
  
  onValue(gameRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      callback(data);
    }
  });

  // Return unsubscribe function
  return () => off(gameRef);
};

/**
 * Check if Firebase is configured
 */
export const isFirebaseConfigured = () => {
  return firebaseConfig.apiKey !== "YOUR_API_KEY" && database !== null;
};

export { database };
