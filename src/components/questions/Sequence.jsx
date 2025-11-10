import React, { useState } from 'react';
import { playButtonBeep, playSuccessBeep, playErrorBeep } from '../../utils/sounds';

/**
 * Sequence Component (Q5 - Web Dev Data Flow)
 * Players must arrange items in correct order
 * Drag and drop to reorder
 */
const Sequence = ({ question, onAnswer }) => {
  const [orderedItems, setOrderedItems] = useState(
    [...question.config.items].sort(() => Math.random() - 0.5) // Shuffle initially
  );
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Handle drag start
  const handleDragStart = (index) => {
    setDraggedIndex(index);
    playButtonBeep();
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drop
  const handleDrop = (dropIndex) => {
    if (draggedIndex === null) return;
    
    const newOrder = [...orderedItems];
    const draggedItem = newOrder[draggedIndex];
    
    // Remove from old position
    newOrder.splice(draggedIndex, 1);
    // Insert at new position
    newOrder.splice(dropIndex, 0, draggedItem);
    
    setOrderedItems(newOrder);
    setDraggedIndex(null);
    playButtonBeep();
    setFeedback('');
  };

  // Handle check
  const handleCheck = () => {
    setIsChecking(true);
    
    // Check if order is correct
    const isCorrect = orderedItems.every((item, index) => 
      item.order === index + 1
    );
    
    if (isCorrect) {
      setFeedback('✓ PERFECT SEQUENCE!');
      playSuccessBeep();
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      setFeedback('✗ INCORRECT ORDER!');
      playErrorBeep();
      setTimeout(() => {
        onAnswer(false, question.points);
      }, 2000);
    }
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
          {question.config.question}
        </p>
      </div>

      {/* Sequence visualization */}
      <div className="mb-6 p-4 border-4 border-retro-accent bg-retro-secondary">
        <div className="flex items-center justify-center gap-2 text-2xl mb-2">
          <span>📥</span>
          <span>→</span>
          <span>⚙️</span>
          <span>→</span>
          <span>💾</span>
          <span>→</span>
          <span>🔍</span>
          <span>→</span>
          <span>📺</span>
        </div>
        <p className="text-xs font-pixel text-gray-400 text-center">
          Arrange the steps in correct order
        </p>
      </div>

      {/* Sequence items */}
      <div className="space-y-3 mb-6">
        {orderedItems.map((item, index) => (
          <div
            key={item.id}
            draggable={!isChecking}
            onDragStart={() => handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(index)}
            className={`draggable p-4 border-4 border-retro-accent bg-retro-primary flex items-center gap-4 ${
              isChecking ? 'cursor-not-allowed opacity-75' : ''
            }`}
            style={{ boxShadow: '4px 4px 0px currentColor' }}
          >
            {/* Position number */}
            <div className="flex-shrink-0 w-12 h-12 border-4 border-retro-success bg-retro-secondary flex items-center justify-center">
              <span className="text-xl font-pixel text-retro-success">
                {index + 1}
              </span>
            </div>
            
            {/* Item content */}
            <div className="flex items-center gap-3 flex-1">
              <span className="text-3xl">{item.icon}</span>
              <span className="text-sm font-pixel text-retro-accent">
                {item.text}
              </span>
            </div>
            
            {/* Drag handle */}
            {!isChecking && (
              <div className="flex-shrink-0 text-gray-500 text-xl">
                ⋮⋮
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Check button */}
      <button
        onClick={handleCheck}
        disabled={isChecking}
        className={`retro-button w-full mb-4 ${
          !isChecking
            ? 'bg-retro-success text-retro-bg pulse-glow'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        ✓ CHECK SEQUENCE
      </button>

      {/* Feedback */}
      {feedback && (
        <div
          className={`p-4 border-4 text-center font-pixel text-sm mb-4 ${
            feedback.includes('PERFECT')
              ? 'border-retro-success text-retro-success bg-retro-secondary'
              : 'border-retro-accent text-retro-accent bg-retro-primary shake'
          }`}
        >
          {feedback}
        </div>
      )}

      {/* Hint */}
      <div className="p-3 border-4 border-dashed border-gray-600 bg-retro-primary">
        <p className="text-xs font-pixel text-gray-400 text-center">
          💡 Drag items to reorder • Think about typical web app data flow
        </p>
      </div>
    </div>
  );
};

export default Sequence;
