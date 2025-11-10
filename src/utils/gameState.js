/**
 * Game State Management
 * Handles real-time synchronization across devices using localStorage
 * For production, replace with Socket.io or Firebase for true real-time sync
 */

const STORAGE_KEY = 'retro-quiz-game-state';
const SYNC_INTERVAL = 500; // Poll every 500ms for changes

/**
 * Initial game state structure
 */
export const INITIAL_STATE = {
  // Game metadata
  gameId: null,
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
    duration: 90, // 1 minute 30 seconds
    remaining: 90,
    isActive: false
  },
  
  // Timestamps
  startTime: null,
  lastUpdate: Date.now()
};

/**
 * Save state to localStorage
 */
export const saveState = (state) => {
  try {
    const stateWithTimestamp = {
      ...state,
      lastUpdate: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateWithTimestamp));
    return true;
  } catch (error) {
    console.error('Error saving state:', error);
    return false;
  }
};

/**
 * Load state from localStorage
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
 * Reset game state
 */
export const resetState = () => {
  const newState = {
    ...INITIAL_STATE,
    gameId: generateGameId(),
    lastUpdate: Date.now()
  };
  saveState(newState);
  return newState;
};

/**
 * Update player data
 */
export const updatePlayer = (playerId, updates) => {
  const state = loadState();
  state.players[playerId] = {
    ...state.players[playerId],
    ...updates
  };
  saveState(state);
  return state;
};

/**
 * Update game status
 */
export const updateGameStatus = (status) => {
  const state = loadState();
  state.status = status;
  if (status === 'playing' && !state.startTime) {
    state.startTime = Date.now();
  }
  saveState(state);
  return state;
};

/**
 * Record player answer
 */
export const recordAnswer = (playerId, questionId, isCorrect, points) => {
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
  const totalQuestions = state.questionOrder.length || 9; // 9 questions total
  if (player.completedQuestions.length >= totalQuestions) {
    state.status = 'finished';
    state.timer.isActive = false;
  }
  
  saveState(state);
  return state;
};

/**
 * Move player to next question
 */
export const moveToNextQuestion = (playerId) => {
  const state = loadState();
  state.players[playerId].currentQuestion += 1;
  saveState(state);
  return state;
};

/**
 * Set question order for the round
 */
export const setQuestionOrder = (questionIds) => {
  const state = loadState();
  state.questionOrder = questionIds;
  saveState(state);
  return state;
};

/**
 * Toggle pause state
 */
export const togglePause = () => {
  const state = loadState();
  state.admin.isPaused = !state.admin.isPaused;
  if (state.admin.isPaused) {
    state.status = 'paused';
  } else {
    state.status = 'playing';
  }
  saveState(state);
  return state;
};

/**
 * Check if both players are ready
 */
export const checkPlayersReady = () => {
  const state = loadState();
  const p1Ready = state.players.player1.name && state.players.player1.isReady;
  const p2Ready = state.players.player2.name && state.players.player2.isReady;
  state.admin.canStart = p1Ready && p2Ready;
  saveState(state);
  return state.admin.canStart;
};

/**
 * Generate unique game ID
 */
export const generateGameId = () => {
  return `game-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Subscribe to state changes
 * Calls callback whenever state changes
 */
export const subscribeToState = (callback) => {
  let lastState = JSON.stringify(loadState());
  
  const checkForChanges = () => {
    const currentState = JSON.stringify(loadState());
    if (currentState !== lastState) {
      lastState = currentState;
      callback(JSON.parse(currentState));
    }
  };
  
  const intervalId = setInterval(checkForChanges, SYNC_INTERVAL);
  
  // Return unsubscribe function
  return () => clearInterval(intervalId);
};

/**
 * Get current question for player
 */
export const getCurrentQuestion = (playerId, questions) => {
  const state = loadState();
  const player = state.players[playerId];
  const questionIndex = player.currentQuestion;
  
  if (questionIndex >= state.questionOrder.length) {
    return null; // Player finished all questions
  }
  
  const questionId = state.questionOrder[questionIndex];
  return questions.find(q => q.id === questionId);
};

/**
 * Check if game is finished
 */
export const isGameFinished = () => {
  const state = loadState();
  const p1Finished = state.players.player1.currentQuestion >= state.questionOrder.length;
  const p2Finished = state.players.player2.currentQuestion >= state.questionOrder.length;
  return p1Finished && p2Finished;
};

/**
 * Get winner
 */
export const getWinner = () => {
  const state = loadState();
  const p1Score = state.players.player1.score;
  const p2Score = state.players.player2.score;
  
  if (p1Score > p2Score) {
    return { winner: 'player1', name: state.players.player1.name, score: p1Score };
  } else if (p2Score > p1Score) {
    return { winner: 'player2', name: state.players.player2.name, score: p2Score };
  } else {
    return { winner: 'tie', score: p1Score };
  }
};

/**
 * Update timer
 */
export const updateTimer = (remaining) => {
  const state = loadState();
  state.timer.remaining = remaining;
  if (remaining <= 0) {
    state.timer.isActive = false;
    state.status = 'finished';
  }
  saveState(state);
  return state;
};

/**
 * Start timer
 */
export const startTimer = () => {
  const state = loadState();
  state.timer.isActive = true;
  state.timer.remaining = state.timer.duration;
  saveState(state);
  return state;
};

/**
 * Stop timer
 */
export const stopTimer = () => {
  const state = loadState();
  state.timer.isActive = false;
  saveState(state);
  return state;
};
