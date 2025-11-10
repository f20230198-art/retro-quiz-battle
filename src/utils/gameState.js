/**
 * Game State Management with Firebase
 * Handles real-time synchronization across devices using Firebase
 * Falls back to localStorage if Firebase is not configured
 */

import { saveStateToFirebase, subscribeToGameState, isFirebaseConfigured } from './firebase';

const STORAGE_KEY = 'retro-quiz-game-state';
const GAME_ID = 'default-game'; // Can be made dynamic for multiple games

/**
 * Initial game state structure
 */
export const INITIAL_STATE = {
  // Game metadata
  gameId: GAME_ID,
  status: 'lobby', // lobby, playing, paused, finished
  currentRound: 0,
  
  // Player data
  players: {
    player1: {
      name: '',
      currentQuestion: 0,
      score: 0,
      answers: [],
      completedQuestions: [],
      isReady: false
    },
    player2: {
      name: '',
      currentQuestion: 0,
      score: 0,
      answers: [],
      completedQuestions: [],
      isReady: false
    }
  },
  
  // Question order (randomized per round)
  questionOrder: [],
  
  // Admin controls
  admin: {
    isPaused: false,
    canStart: false
  },
  
  // Timer (90 seconds per round)
  timer: {
    duration: 90,
    remaining: 90,
    isActive: false
  },
  
  // Timestamps
  startTime: null,
  lastUpdate: Date.now()
};

/**
 * Save state to Firebase or localStorage
 */
export const saveState = async (state) => {
  try {
    const stateWithTimestamp = {
      ...state,
      lastUpdate: Date.now()
    };

    // Try Firebase first
    if (isFirebaseConfigured()) {
      const success = await saveStateToFirebase(GAME_ID, stateWithTimestamp);
      if (success) {
        // Also save to localStorage as backup
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithTimestamp));
        return true;
      }
    }

    // Fallback to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithTimestamp));
    return true;
  } catch (error) {
    console.error('Error saving state:', error);
    return false;
  }
};

/**
 * Load state from localStorage (initial load)
 */
export const loadState = () => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      return JSON.parse(savedState);
    }
    return INITIAL_STATE;
  } catch (error) {
    console.error('Error loading state:', error);
    return INITIAL_STATE;
  }
};

/**
 * Subscribe to real-time state changes
 */
export const subscribeToState = (callback) => {
  if (isFirebaseConfigured()) {
    // Subscribe to Firebase updates
    return subscribeToGameState(GAME_ID, (data) => {
      // Update localStorage as backup
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      callback(data);
    });
  } else {
    // Fallback: poll localStorage for changes
    const interval = setInterval(() => {
      const state = loadState();
      callback(state);
    }, 500);

    return () => clearInterval(interval);
  }
};

/**
 * Reset game state
 */
export const resetState = async () => {
  const newState = { ...INITIAL_STATE, gameId: GAME_ID };
  await saveState(newState);
  return newState;
};

/**
 * Update player information
 */
export const updatePlayer = async (playerId, updates) => {
  const state = loadState();
  state.players[playerId] = {
    ...state.players[playerId],
    ...updates
  };
  await saveState(state);
  return state;
};

/**
 * Update game status
 */
export const updateGameStatus = async (status) => {
  const state = loadState();
  state.status = status;
  await saveState(state);
  return state;
};

/**
 * Record player answer
 */
export const recordAnswer = async (playerId, questionId, isCorrect, points) => {
  const state = loadState();
  const player = state.players[playerId];
  
  player.answers.push({
    questionId,
    isCorrect,
    points: isCorrect ? points : 0,
    timestamp: Date.now()
  });
  
  if (isCorrect) {
    player.score += points;
    player.completedQuestions.push(questionId);
  }
  
  // Check if player completed all questions - auto-win
  const totalQuestions = state.questionOrder.length || 9;
  if (player.completedQuestions.length >= totalQuestions) {
    state.status = 'finished';
    state.timer.isActive = false;
  }
  
  await saveState(state);
  return state;
};

/**
 * Move player to next question
 */
export const moveToNextQuestion = async (playerId) => {
  const state = loadState();
  state.players[playerId].currentQuestion += 1;
  await saveState(state);
  return state;
};

/**
 * Set question order for the round
 */
export const setQuestionOrder = async (questionIds) => {
  const state = loadState();
  state.questionOrder = questionIds;
  await saveState(state);
  return state;
};

/**
 * Toggle pause state
 */
export const togglePause = async () => {
  const state = loadState();
  state.admin.isPaused = !state.admin.isPaused;
  await saveState(state);
  return state;
};

/**
 * Start new round
 */
export const startNewRound = async () => {
  const state = loadState();
  
  // Reset player progress but keep names
  Object.keys(state.players).forEach(playerId => {
    state.players[playerId] = {
      ...state.players[playerId],
      currentQuestion: 0,
      score: 0,
      answers: [],
      completedQuestions: [],
      isReady: false
    };
  });
  
  state.status = 'lobby';
  state.currentRound += 1;
  state.startTime = null;
  state.timer = {
    duration: 90,
    remaining: 90,
    isActive: false
  };
  
  await saveState(state);
  return state;
};

/**
 * Start game
 */
export const startGame = async () => {
  const state = loadState();
  state.status = 'playing';
  state.startTime = Date.now();
  state.timer.isActive = true;
  state.timer.remaining = state.timer.duration;
  await saveState(state);
  return state;
};

/**
 * Get winner
 */
export const getWinner = (state) => {
  const p1Score = state.players.player1.score;
  const p2Score = state.players.player2.score;
  
  if (p1Score > p2Score) return 'player1';
  if (p2Score > p1Score) return 'player2';
  return 'tie';
};

/**
 * Timer management
 */
export const updateTimer = async (remaining) => {
  const state = loadState();
  state.timer.remaining = Math.max(0, remaining);
  
  if (state.timer.remaining <= 0) {
    state.timer.isActive = false;
    state.status = 'finished';
  }
  
  await saveState(state);
  return state;
};

export const startTimer = async () => {
  const state = loadState();
  state.timer.isActive = true;
  state.timer.remaining = state.timer.duration;
  await saveState(state);
  return state;
};

export const stopTimer = async () => {
  const state = loadState();
  state.timer.isActive = false;
  await saveState(state);
  return state;
};
