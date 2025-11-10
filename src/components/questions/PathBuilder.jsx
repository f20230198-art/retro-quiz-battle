import React, { useState } from 'react';
import { playButtonBeep, playSuccessBeep, playErrorBeep } from '../../utils/sounds';

/**
 * Path Builder Component (Q1 - Robotics)
 * Players press buttons (L, M, R) to build a path
 * Must match the target path exactly to proceed
 */
const PathBuilder = ({ question, onAnswer }) => {
  const [currentPath, setCurrentPath] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const { targetPath, buttons, maxAttempts, pathDiagram } = question.config;

  // Handle button press
  const handleButtonPress = (button) => {
    if (isChecking) return;
    
    playButtonBeep();
    const newPath = [...currentPath, button];
    setCurrentPath(newPath);
    setFeedback('');
  };

  // Clear path
  const handleClear = () => {
    playButtonBeep();
    setCurrentPath([]);
    setFeedback('');
  };

  // Check if path matches target
  const handleCheck = () => {
    setIsChecking(true);
    const isCorrect = JSON.stringify(currentPath) === JSON.stringify(targetPath);
    
    if (isCorrect) {
      setFeedback('✓ CORRECT PATH!');
      playSuccessBeep();
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setFeedback(`✗ INCORRECT! Attempts: ${newAttempts}/${maxAttempts}`);
      playErrorBeep();
      
      if (newAttempts >= maxAttempts) {
        setTimeout(() => {
          onAnswer(false, question.points);
        }, 2000);
      } else {
        setTimeout(() => {
          setCurrentPath([]);
          setFeedback('');
          setIsChecking(false);
        }, 1500);
      }
    }
  };

  // Render visual path diagram
  const renderPathDiagram = () => {
    if (!pathDiagram) return null;
    
    return (
      <div className="mb-6 p-6 border-4 border-retro-accent bg-retro-primary">
        <h3 className="text-xs font-pixel text-retro-warning mb-4 text-center">
          TARGET PATH
        </h3>
        <svg viewBox="0 0 400 200" className="w-full max-w-md mx-auto" style={{ imageRendering: 'pixelated' }}>
          {/* Draw path segments */}
          {pathDiagram.map((segment, index) => {
            let x = 50, y = 50;
            let path = '';
            
            // Calculate starting position based on previous segments
            for (let i = 0; i < index; i++) {
              const prev = pathDiagram[i];
              if (prev.direction === 'R') x += prev.length * 15;
              else if (prev.direction === 'L') x -= prev.length * 15;
              else if (prev.direction === 'M') y += prev.length * 15;
            }
            
            // Draw current segment
            if (segment.direction === 'R') {
              path = `M ${x} ${y} L ${x + segment.length * 15} ${y}`;
            } else if (segment.direction === 'L') {
              path = `M ${x} ${y} L ${x - segment.length * 15} ${y}`;
            } else if (segment.direction === 'M') {
              path = `M ${x} ${y} L ${x} ${y + segment.length * 15}`;
            }
            
            // Highlight completed segments
            const isCompleted = index < currentPath.length;
            
            return (
              <g key={index}>
                <path
                  d={path}
                  stroke={isCompleted ? '#00ff41' : '#e94560'}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="square"
                  className={isCompleted ? 'animate-pulse' : ''}
                />
                {/* Arrow at end of segment */}
                {index === currentPath.length - 1 && (
                  <circle
                    cx={segment.direction === 'R' ? x + segment.length * 15 : segment.direction === 'L' ? x - segment.length * 15 : x}
                    cy={segment.direction === 'M' ? y + segment.length * 15 : y}
                    r="5"
                    fill="#00ff41"
                    className="animate-pulse"
                  />
                )}
              </g>
            );
          })}
          {/* Start marker */}
          <circle cx="50" cy="50" r="6" fill="#ffcc00" />
          <text x="50" y="40" fontSize="10" fill="#ffcc00" textAnchor="middle" className="font-pixel">START</text>
        </svg>
      </div>
    );
  };

  // Render current path sequence
  const renderPath = () => {
    return (
      <div className="flex items-center justify-center gap-2 min-h-[60px] flex-wrap">
        {currentPath.length === 0 ? (
          <span className="text-sm font-pixel text-gray-500">
            Press buttons to build path...
          </span>
        ) : (
          currentPath.map((step, index) => (
            <div
              key={index}
              className="px-4 py-2 border-4 border-retro-success bg-retro-secondary text-retro-success font-pixel text-lg"
              style={{ animation: 'slideInUp 0.2s ease-out' }}
            >
              {step}
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="retro-card">
      {/* Question header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="question-badge text-retro-accent">
            {question.category}
          </span>
          <span className="text-sm font-pixel text-retro-warning">
            {question.points} pts
          </span>
        </div>
        <h2 className="text-xl font-pixel text-retro-success mb-4 leading-relaxed">
          {question.title}
        </h2>
        <p className="text-sm font-pixel text-gray-300 leading-relaxed">
          {question.description}
        </p>
      </div>

      {/* Visual path diagram */}
      {renderPathDiagram()}

      {/* Robot visualization */}
      <div className="mb-6 p-6 border-4 border-retro-accent bg-retro-secondary text-center">
        <div className="text-6xl mb-2">🤖</div>
        <p className="text-xs font-pixel text-gray-400">
          Follow the path above with {targetPath.length} moves
        </p>
      </div>

      {/* Path display */}
      <div className="mb-6 p-4 border-4 border-dashed border-retro-success bg-retro-primary">
        {renderPath()}
      </div>

      {/* Control buttons */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {buttons.map((button) => (
          <button
            key={button}
            onClick={() => handleButtonPress(button)}
            disabled={isChecking || currentPath.length >= targetPath.length}
            className={`retro-button text-2xl py-6 ${
              isChecking || currentPath.length >= targetPath.length
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-retro-accent text-white hover:bg-retro-accent'
            }`}
          >
            {button === 'L' && '⬅️'}
            {button === 'M' && '⬆️'}
            {button === 'R' && '➡️'}
            <div className="text-sm mt-2">{button}</div>
          </button>
        ))}
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <button
          onClick={handleClear}
          disabled={isChecking || currentPath.length === 0}
          className="retro-button bg-retro-warning text-retro-bg"
        >
          🔄 CLEAR
        </button>
        <button
          onClick={handleCheck}
          disabled={isChecking || currentPath.length !== targetPath.length}
          className={`retro-button ${
            currentPath.length === targetPath.length
              ? 'bg-retro-success text-retro-bg pulse-glow'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          ✓ CHECK
        </button>
      </div>

      {/* Feedback */}
      {feedback && (
        <div
          className={`p-4 border-4 text-center font-pixel text-sm ${
            feedback.includes('CORRECT')
              ? 'border-retro-success text-retro-success bg-retro-secondary'
              : 'border-retro-accent text-retro-accent bg-retro-primary shake'
          }`}
        >
          {feedback}
        </div>
      )}

      {/* Hint */}
      <div className="mt-4 p-3 border-4 border-dashed border-gray-600 bg-retro-primary">
        <p className="text-xs font-pixel text-gray-400 text-center">
          💡 Build a path with exactly {targetPath.length} moves • Attempts: {attempts}/{maxAttempts}
        </p>
      </div>
    </div>
  );
};

export default PathBuilder;
