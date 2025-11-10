import React, { useEffect, useState } from 'react';
import {
  updateGameStatus,
  togglePause,
  resetState,
  setQuestionOrder,
  checkPlayersReady,
  isGameFinished,
  getWinner,
  startTimer,
  stopTimer,
  updateTimer,
  loadState
} from '../utils/gameState';
import { getRandomizedQuestions, getTotalPoints, QUESTIONS } from '../data/questions';
import { playButtonBeep, playSuccessBeep } from '../utils/sounds';

/**
 * Admin Panel Component
 * Mobile-optimized control panel for game management
 * Allows admin to start, pause, reset, and monitor the game
 */
const AdminPanel = ({ gameState, onRoleChange }) => {
  const [canStart, setCanStart] = useState(false);
  const [winner, setWinner] = useState(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const player1 = gameState.players.player1;
  const player2 = gameState.players.player2;

  // Check if players are ready
  useEffect(() => {
    const ready = checkPlayersReady();
    setCanStart(ready);
  }, [player1.name, player1.isReady, player2.name, player2.isReady]);

  // Check if game is finished
  useEffect(() => {
    if (isGameFinished() && gameState.status === 'playing') {
      const winnerData = getWinner();
      setWinner(winnerData);
      updateGameStatus('finished');
      stopTimer();
      playSuccessBeep();
    }
  }, [player1.currentQuestion, player2.currentQuestion, gameState.status]);

  // Timer countdown - only runs on admin
  useEffect(() => {
    let interval;
    
    if (gameState.timer?.isActive && gameState.status === 'playing') {
      interval = setInterval(() => {
        const currentState = loadState();
        const newRemaining = currentState.timer.remaining - 1;
        
        if (newRemaining <= 0) {
          clearInterval(interval);
          updateTimer(0);
          updateGameStatus('finished');
          const winnerData = getWinner();
          setWinner(winnerData);
          playSuccessBeep();
        } else {
          updateTimer(newRemaining);
        }
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [gameState.timer?.isActive, gameState.status]);

  // Handle start game
  const handleStartGame = () => {
    playButtonBeep();
    
    // Randomize question order
    const randomizedQuestions = getRandomizedQuestions();
    const questionIds = randomizedQuestions.map(q => q.id);
    setQuestionOrder(questionIds);
    
    // Start the game and timer
    updateGameStatus('playing');
    startTimer();
  };

  // Handle pause/resume
  const handleTogglePause = () => {
    playButtonBeep();
    togglePause();
    
    // Pause/resume timer
    if (gameState.status === 'paused') {
      startTimer();
    } else {
      stopTimer();
    }
  };

  // Handle reset
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the game? All progress will be lost.')) {
      playButtonBeep();
      resetState();
      setWinner(null);
      setShowAnswers(false);
    }
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get answer for a question
  const getCorrectAnswer = (questionId) => {
    const question = QUESTIONS.find(q => q.id === questionId);
    if (!question) return 'N/A';
    
    switch (question.type) {
      case 'path-builder':
        return question.config.targetPath.join(' → ');
      case 'mcq':
        const correctOption = question.config.options.find(opt => opt.isCorrect);
        return correctOption ? `${correctOption.id.toUpperCase()}. ${correctOption.text}` : 'N/A';
      case 'multi-select':
        const correctOptions = question.config.options.filter(opt => opt.isCorrect);
        return correctOptions.map(opt => opt.text).join(' + ');
      case 'drag-drop':
        return question.config.items.map(item => `${item.text} → ${item.correctZone}`).join(', ');
      case 'sequence':
        return question.config.items.sort((a, b) => a.order - b.order).map(item => item.text).join(' → ');
      case 'password-builder':
        return 'Any password meeting all 5 requirements';
      case 'real-vs-ai-chat':
        return question.config.chatA.isReal ? 'Chat A (Real)' : 'Chat B (Real)';
      case 'real-vs-ai-image':
        return question.config.imageA.isReal ? 'Image A (Real)' : 'Image B (Real)';
      default:
        return 'N/A';
    }
  };

  // Render lobby view
  if (gameState.status === 'lobby') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="stars"></div>
        <div className="content-container">
          <div className="retro-container max-w-2xl mx-auto">
            {/* Header */}
            <div className="retro-card text-center mb-6">
              <div className="text-6xl mb-4">👑</div>
              <h1 className="text-2xl md:text-3xl font-pixel text-retro-accent mb-2">
                ADMIN PANEL
              </h1>
              <p className="text-xs font-pixel text-gray-300">
                Game Control Center
              </p>
            </div>

            {/* Player status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Player 1 */}
              <div className={`retro-card ${player1.isReady ? 'border-retro-success' : 'border-gray-500'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg">🎮</span>
                  <span className={`text-xs font-pixel ${player1.isReady ? 'text-retro-success' : 'text-gray-400'}`}>
                    {player1.isReady ? '✓ READY' : '⏳ WAITING'}
                  </span>
                </div>
                <h3 className="text-sm font-pixel text-retro-success mb-1">
                  PLAYER 1
                </h3>
                <p className="text-xs font-pixel text-gray-300">
                  {player1.name || 'Not joined'}
                </p>
              </div>

              {/* Player 2 */}
              <div className={`retro-card ${player2.isReady ? 'border-retro-success' : 'border-gray-500'}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg">🎯</span>
                  <span className={`text-xs font-pixel ${player2.isReady ? 'text-retro-success' : 'text-gray-400'}`}>
                    {player2.isReady ? '✓ READY' : '⏳ WAITING'}
                  </span>
                </div>
                <h3 className="text-sm font-pixel text-retro-warning mb-1">
                  PLAYER 2
                </h3>
                <p className="text-xs font-pixel text-gray-300">
                  {player2.name || 'Not joined'}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="retro-card">
              <h3 className="text-lg font-pixel text-retro-accent mb-4 text-center">
                GAME CONTROLS
              </h3>
              <div className="space-y-3">
                <button
                  onClick={handleStartGame}
                  disabled={!canStart}
                  className={`retro-button w-full ${
                    canStart
                      ? 'bg-retro-success text-retro-bg'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {canStart ? '▶ START GAME' : '⏳ WAITING FOR PLAYERS'}
                </button>
                <button
                  onClick={handleReset}
                  className="retro-button bg-retro-accent text-white w-full"
                >
                  🔄 RESET GAME
                </button>
                <button
                  onClick={onRoleChange}
                  className="text-xs font-pixel text-gray-400 hover:text-retro-accent w-full text-center"
                >
                  ← Change Role
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="retro-card mt-6">
              <h3 className="text-sm font-pixel text-retro-accent mb-3">
                📊 GAME INFO
              </h3>
              <div className="text-xs font-pixel text-gray-300 space-y-2">
                <p>• Total Questions: {getRandomizedQuestions().length}</p>
                <p>• Total Points: {getTotalPoints()}</p>
                <p>• Question order randomized each round</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render game finished view
  if (gameState.status === 'finished' && winner) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="stars"></div>
        <div className="content-container">
          <div className="retro-container max-w-2xl mx-auto">
            <div className="retro-card text-center mb-6">
              <div className="text-6xl mb-4 pulse-glow">🏆</div>
              <h1 className="text-3xl font-pixel text-retro-success mb-6">
                GAME OVER!
              </h1>
              
              {winner.winner === 'tie' ? (
                <div>
                  <h2 className="text-xl font-pixel text-retro-warning mb-4">
                    IT'S A TIE!
                  </h2>
                  <p className="text-lg font-pixel text-gray-300">
                    Both players scored {winner.score} points
                  </p>
                </div>
              ) : (
                <div>
                  <h2 className="text-xl font-pixel text-retro-success mb-4">
                    WINNER: {winner.name}
                  </h2>
                  <p className="text-lg font-pixel text-gray-300 mb-2">
                    Score: {winner.score} points
                  </p>
                </div>
              )}
            </div>

            {/* Final scores */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="retro-card text-center">
                <div className="text-3xl mb-2">🎮</div>
                <h3 className="text-sm font-pixel text-retro-success mb-2">
                  {player1.name}
                </h3>
                <p className="score-display">{player1.score}</p>
                <p className="text-xs font-pixel text-gray-400 mt-2">
                  {player1.completedQuestions.length} correct
                </p>
              </div>
              <div className="retro-card text-center">
                <div className="text-3xl mb-2">🎯</div>
                <h3 className="text-sm font-pixel text-retro-warning mb-2">
                  {player2.name}
                </h3>
                <p className="score-display">{player2.score}</p>
                <p className="text-xs font-pixel text-gray-400 mt-2">
                  {player2.completedQuestions.length} correct
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="retro-card">
              <button
                onClick={handleReset}
                className="retro-button bg-retro-success text-retro-bg w-full mb-3"
              >
                🔄 NEW GAME
              </button>
              <button
                onClick={onRoleChange}
                className="text-xs font-pixel text-gray-400 hover:text-retro-accent w-full text-center"
              >
                ← Change Role
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render active game monitoring view
  return (
    <div className="min-h-screen p-4">
      <div className="stars"></div>
      <div className="content-container">
        <div className="retro-container max-w-2xl mx-auto">
          {/* Header with Timer */}
          <div className="retro-card text-center mb-6">
            <div className="text-4xl mb-2">👑</div>
            <h1 className="text-xl font-pixel text-retro-accent mb-2">
              ADMIN PANEL
            </h1>
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className={`text-xs font-pixel ${
                gameState.status === 'paused' ? 'text-retro-warning blink' : 'text-retro-success'
              }`}>
                {gameState.status === 'paused' ? '⏸ PAUSED' : '▶ PLAYING'}
              </span>
            </div>
            {/* Timer Display */}
            <div className={`text-3xl font-pixel ${
              gameState.timer?.remaining <= 10 ? 'text-retro-accent blink' : 
              gameState.timer?.remaining <= 30 ? 'text-retro-warning' : 'text-retro-success'
            }`}>
              ⏱️ {formatTime(gameState.timer?.remaining || 0)}
            </div>
          </div>

          {/* Player progress */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Player 1 */}
            <div className="retro-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">🎮</span>
                <span className="score-display">{player1.score}</span>
              </div>
              <h3 className="text-sm font-pixel text-retro-success mb-2">
                {player1.name}
              </h3>
              <div className="text-xs font-pixel text-gray-300 space-y-1">
                <p>Question: {player1.currentQuestion + 1} / {gameState.questionOrder.length}</p>
                <p>Correct: {player1.completedQuestions.length}</p>
              </div>
              {/* Progress bar */}
              <div className="mt-3 h-2 bg-retro-secondary border-2 border-retro-success">
                <div
                  className="h-full bg-retro-success transition-all duration-500"
                  style={{
                    width: `${(player1.currentQuestion / gameState.questionOrder.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>

            {/* Player 2 */}
            <div className="retro-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">🎯</span>
                <span className="score-display">{player2.score}</span>
              </div>
              <h3 className="text-sm font-pixel text-retro-warning mb-2">
                {player2.name}
              </h3>
              <div className="text-xs font-pixel text-gray-300 space-y-1">
                <p>Question: {player2.currentQuestion + 1} / {gameState.questionOrder.length}</p>
                <p>Correct: {player2.completedQuestions.length}</p>
              </div>
              {/* Progress bar */}
              <div className="mt-3 h-2 bg-retro-secondary border-2 border-retro-warning">
                <div
                  className="h-full bg-retro-warning transition-all duration-500"
                  style={{
                    width: `${(player2.currentQuestion / gameState.questionOrder.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="retro-card">
            <h3 className="text-lg font-pixel text-retro-accent mb-4 text-center">
              GAME CONTROLS
            </h3>
            <div className="space-y-3">
              <button
                onClick={handleTogglePause}
                className={`retro-button w-full ${
                  gameState.status === 'paused'
                    ? 'bg-retro-success text-retro-bg'
                    : 'bg-retro-warning text-retro-bg'
                }`}
              >
                {gameState.status === 'paused' ? '▶ RESUME' : '⏸ PAUSE'}
              </button>
              <button
                onClick={handleReset}
                className="retro-button bg-retro-accent text-white w-full"
              >
                🔄 RESET GAME
              </button>
              <button
                onClick={() => {
                  playButtonBeep();
                  setShowAnswers(!showAnswers);
                }}
                className="retro-button bg-retro-success text-retro-bg w-full"
              >
                {showAnswers ? '👁️ HIDE ANSWERS' : '👁️ SHOW ANSWERS'}
              </button>
            </div>
          </div>

          {/* Answer Key */}
          {showAnswers && (
            <div className="retro-card mt-6">
              <h3 className="text-sm font-pixel text-retro-accent mb-4 text-center">
                📝 ANSWER KEY
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {QUESTIONS.filter(q => q.type !== 'placeholder').map((q) => (
                  <div key={q.id} className="p-3 border-2 border-gray-600 bg-retro-secondary">
                    <div className="text-xs font-pixel text-retro-warning mb-2">
                      {q.title} ({q.points} pts)
                    </div>
                    <div className="text-xs font-pixel text-retro-success leading-relaxed">
                      ✓ {getCorrectAnswer(q.id)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Game info */}
          <div className="retro-card mt-6">
            <h3 className="text-sm font-pixel text-retro-accent mb-3">
              📊 GAME STATUS
            </h3>
            <div className="text-xs font-pixel text-gray-300 space-y-2">
              <p>• Total Questions: {gameState.questionOrder.length}</p>
              <p>• Game Time: {gameState.startTime ? Math.floor((Date.now() - gameState.startTime) / 1000) : 0}s</p>
              <p>• Status: {gameState.status.toUpperCase()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
