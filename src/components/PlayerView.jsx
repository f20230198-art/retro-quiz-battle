import React, { useState } from 'react';
import { QUESTIONS, getRandomizedQuestion } from '../data/questions';
import {
  updatePlayer,
  recordAnswer,
  getWinner
} from '../utils/gameState';
import { playSuccessBeep, playErrorBeep, playButtonBeep } from '../utils/sounds';

// Import question components
import PathBuilder from './questions/PathBuilder';
import MCQ from './questions/MCQ';
import MultiSelect from './questions/MultiSelect';
import DragDrop from './questions/DragDrop';
import Sequence from './questions/Sequence';
import PasswordBuilder from './questions/PasswordBuilder';
import RealVsAIChat from './questions/RealVsAIChat';

/**
 * Player View Component
 * Main game interface for players
 * Displays questions, tracks progress, and shows scores
 */
const PlayerView = ({ playerId, gameState, onRoleChange }) => {
  const [playerName, setPlayerName] = useState('');
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showQuestionSelection, setShowQuestionSelection] = useState(true);

  const player = gameState.players[playerId];
  const otherPlayerId = playerId === 'player1' ? 'player2' : 'player1';
  const otherPlayer = gameState.players[otherPlayerId];

  // Players just display the timer - they don't control it
  // Only the Admin controls the timer countdown to prevent multiple intervals

  // Handle name submission
  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim()) {
      updatePlayer(playerId, { name: playerName.trim(), isReady: true });
      setNameSubmitted(true);
      playSuccessBeep();
    }
  };

  // Handle answer submission
  const handleAnswerSubmit = (isAnswerCorrect, points) => {
    // Record the answer
    recordAnswer(playerId, currentQuestion.id, isAnswerCorrect, points);

    // Show feedback
    setIsCorrect(isAnswerCorrect);
    setFeedbackMessage(
      isAnswerCorrect
        ? `🎉 CORRECT! +${points} points`
        : '❌ INCORRECT! Try the next question'
    );
    setShowFeedback(true);

    // Play sound
    if (isAnswerCorrect) {
      playSuccessBeep();
    } else {
      playErrorBeep();
    }

    // Return to question selection after delay
    setTimeout(() => {
      setShowFeedback(false);
      setShowQuestionSelection(true);
      setCurrentQuestion(null);
    }, 1500);
  };

  // Render question component based on type
  const renderQuestion = () => {
    if (!currentQuestion) {
      return (
        <div className="retro-card text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-2xl font-pixel text-retro-success mb-4">
            QUIZ COMPLETE!
          </h2>
          <p className="text-lg font-pixel text-retro-warning mb-4">
            Your Score: {player.score}
          </p>
          <p className="text-sm font-pixel text-gray-300">
            Waiting for other player...
          </p>
        </div>
      );
    }

    const questionProps = {
      question: currentQuestion,
      onAnswer: handleAnswerSubmit,
    };

    switch (currentQuestion.type) {
      case 'path-builder':
        return <PathBuilder {...questionProps} />;
      case 'mcq':
        return <MCQ {...questionProps} />;
      case 'multi-select':
        return <MultiSelect {...questionProps} />;
      case 'drag-drop':
        return <DragDrop {...questionProps} />;
      case 'sequence':
        return <Sequence {...questionProps} />;
      case 'password-builder':
        return <PasswordBuilder {...questionProps} />;
      case 'real-vs-ai-chat':
        return <RealVsAIChat {...questionProps} />;
      default:
        return <div>Unknown question type</div>;
    }
  };

  // Handle back to menu
  const handleBackToMenu = () => {
    playButtonBeep();
    setCurrentQuestion(null);
    setShowQuestionSelection(true);
    setShowFeedback(false);
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Render question selection screen
  const renderQuestionSelection = () => {
    const availableQuestions = QUESTIONS.filter(q => 
      !player.completedQuestions.includes(q.id)
    );

    if (availableQuestions.length === 0) {
      return (
        <div className="retro-card text-center">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-2xl font-pixel text-retro-success mb-4">
            ALL COMPLETE!
          </h2>
          <p className="text-lg font-pixel text-retro-warning mb-4">
            Your Score: {player.score}
          </p>
          <p className="text-sm font-pixel text-gray-300">
            Waiting for game to end...
          </p>
        </div>
      );
    }

    return (
      <div className="retro-card">
        <h2 className="text-2xl font-pixel text-retro-accent mb-6 text-center">
          SELECT A QUESTION
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {availableQuestions.map((q) => {
            const icons = {
              'path-builder': '🤖',
              'mcq': '📝',
              'multi-select': '☑️',
              'drag-drop': '🎯',
              'sequence': '🔄',
              'password-builder': '🔐',
              'real-vs-ai-chat': '💬'
            };

            return (
              <button
                key={q.id}
                onClick={() => {
                  playButtonBeep();
                  // Randomize question (MCQ options order, robot path, etc.)
                  const randomizedQ = getRandomizedQuestion(q);
                  setCurrentQuestion(randomizedQ);
                  setShowQuestionSelection(false);
                }}
                className="retro-button bg-retro-accent text-white p-6 flex flex-col items-center gap-3 hover:scale-105 transition-transform"
              >
                <div className="text-4xl">{icons[q.type] || '❓'}</div>
                <div className="text-xs text-center leading-relaxed">
                  {q.title}
                </div>
                <div className="text-xs text-retro-warning">
                  {q.points} pts
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-6 p-4 border-4 border-dashed border-gray-600 bg-retro-primary text-center">
          <p className="text-xs font-pixel text-gray-400">
            Completed: {player.completedQuestions.length} / {QUESTIONS.length}
          </p>
        </div>
      </div>
    );
  };

  // Waiting for game to start
  if (gameState.status === 'lobby') {
    if (!nameSubmitted) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="stars"></div>
          <div className="content-container">
            <div className="retro-container max-w-md mx-auto">
              <div className="retro-card text-center">
                <div className="text-6xl mb-4">
                  {playerId === 'player1' ? '🎮' : '🎯'}
                </div>
                <h2 className="text-2xl font-pixel text-retro-accent mb-6">
                  {playerId === 'player1' ? 'PLAYER 1' : 'PLAYER 2'}
                </h2>
                <form onSubmit={handleNameSubmit}>
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="ENTER YOUR NAME"
                    className="retro-input w-full mb-6 text-center"
                    maxLength={20}
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="retro-button bg-retro-success text-retro-bg w-full"
                  >
                    READY!
                  </button>
                </form>
                <button
                  onClick={onRoleChange}
                  className="mt-4 text-xs font-pixel text-gray-400 hover:text-retro-accent"
                >
                  ← Change Role
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="stars"></div>
        <div className="content-container">
          <div className="retro-container max-w-md mx-auto">
            <div className="retro-card text-center">
              <div className="text-6xl mb-4 blink">⏳</div>
              <h2 className="text-xl font-pixel text-retro-success mb-4">
                READY, {player.name}!
              </h2>
              <p className="text-sm font-pixel text-gray-300 mb-4">
                Waiting for admin to start...
              </p>
              <div className="spinner mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Game finished - show results
  if (gameState.status === 'finished') {
    const winner = getWinner();
    const isWinner = winner.winner === playerId;
    const isTie = winner.winner === 'tie';

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="stars"></div>
        <div className="content-container">
          <div className="retro-container max-w-2xl mx-auto">
            <div className="retro-card text-center">
              <div className="text-6xl mb-6">
                {isTie ? '🤝' : isWinner ? '🏆' : '🎮'}
              </div>
              <h1 className={`text-3xl font-pixel mb-6 ${
                isTie ? 'text-retro-warning' : isWinner ? 'text-retro-success' : 'text-retro-accent'
              }`}>
                {isTie ? 'TIE GAME!' : isWinner ? 'YOU WIN!' : 'GAME OVER'}
              </h1>

              {/* Final Scores */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className={`p-4 border-4 ${
                  playerId === winner.winner ? 'border-retro-success bg-retro-success bg-opacity-20' : 'border-gray-600'
                }`}>
                  <div className="text-2xl mb-2">
                    {playerId === 'player1' ? '🎮' : '🎯'}
                  </div>
                  <div className="text-sm font-pixel text-gray-300 mb-2">
                    {player.name}
                  </div>
                  <div className="text-3xl font-pixel text-retro-success">
                    {player.score}
                  </div>
                  <div className="text-xs font-pixel text-gray-400 mt-2">
                    {player.completedQuestions.length} questions
                  </div>
                </div>

                <div className={`p-4 border-4 ${
                  otherPlayerId === winner.winner ? 'border-retro-success bg-retro-success bg-opacity-20' : 'border-gray-600'
                }`}>
                  <div className="text-2xl mb-2">
                    {otherPlayerId === 'player1' ? '🎮' : '🎯'}
                  </div>
                  <div className="text-sm font-pixel text-gray-300 mb-2">
                    {otherPlayer.name}
                  </div>
                  <div className="text-3xl font-pixel text-retro-warning">
                    {otherPlayer.score}
                  </div>
                  <div className="text-xs font-pixel text-gray-400 mt-2">
                    {otherPlayer.completedQuestions.length} questions
                  </div>
                </div>
              </div>

              {/* Game Stats */}
              <div className="p-4 border-4 border-dashed border-gray-600 bg-retro-primary mb-6">
                <div className="text-xs font-pixel text-gray-300 space-y-2">
                  <p>⏱️ Time Used: {formatTime(90 - (gameState.timer?.remaining || 0))}</p>
                  <p>📊 Total Questions: {QUESTIONS.length}</p>
                </div>
              </div>

              <p className="text-sm font-pixel text-gray-400">
                Waiting for admin to start new round...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Game paused
  if (gameState.status === 'paused') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="stars"></div>
        <div className="content-container">
          <div className="retro-container max-w-md mx-auto">
            <div className="retro-card text-center">
              <div className="text-6xl mb-4">⏸️</div>
              <h2 className="text-2xl font-pixel text-retro-warning mb-4">
                GAME PAUSED
              </h2>
              <p className="text-sm font-pixel text-gray-300">
                Waiting for admin to resume...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active gameplay
  return (
    <div className="min-h-screen p-4">
      <div className="stars"></div>
      <div className="content-container">
        <div className="retro-container">
          {/* Header with scores and timer */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Player info */}
            <div className="retro-card text-center">
              <div className="text-2xl mb-2">
                {playerId === 'player1' ? '🎮' : '🎯'}
              </div>
              <div className="text-xs font-pixel text-gray-300 mb-1">
                {player.name}
              </div>
              <div className="score-display">{player.score}</div>
            </div>

            {/* Timer */}
            <div className="retro-card text-center">
              <div className="text-xs font-pixel text-gray-400 mb-1">TIME LEFT</div>
              <div className={`text-2xl font-pixel ${
                gameState.timer?.remaining <= 10 ? 'text-retro-accent blink' : 
                gameState.timer?.remaining <= 30 ? 'text-retro-warning' : 'text-retro-success'
              }`}>
                ⏱️ {formatTime(gameState.timer?.remaining || 0)}
              </div>
            </div>

            {/* Other player info */}
            <div className="retro-card text-center">
              <div className="text-2xl mb-2">
                {otherPlayerId === 'player1' ? '🎮' : '🎯'}
              </div>
              <div className="text-xs font-pixel text-gray-300 mb-1">
                {otherPlayer.name}
              </div>
              <div className="score-display">{otherPlayer.score}</div>
            </div>
          </div>

          {/* Back to menu button */}
          {!showQuestionSelection && (
            <div className="mb-4">
              <button
                onClick={handleBackToMenu}
                className="retro-button bg-retro-warning text-retro-bg px-4 py-2 text-sm"
              >
                ← BACK TO MENU
              </button>
            </div>
          )}

          {/* Question display or selection */}
          <div className="max-w-3xl mx-auto">
            {showFeedback ? (
              <div
                className={`retro-card text-center ${
                  isCorrect ? 'border-retro-success' : 'border-retro-accent'
                }`}
                style={{ animation: 'slideInUp 0.3s ease-out' }}
              >
                <div className="text-6xl mb-4">
                  {isCorrect ? '🎉' : '❌'}
                </div>
                <h2
                  className={`text-2xl font-pixel mb-4 ${
                    isCorrect ? 'text-retro-success' : 'text-retro-accent'
                  }`}
                >
                  {feedbackMessage}
                </h2>
              </div>
            ) : showQuestionSelection ? (
              renderQuestionSelection()
            ) : (
              renderQuestion()
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerView;
