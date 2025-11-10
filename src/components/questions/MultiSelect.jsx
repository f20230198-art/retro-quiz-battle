import React, { useState } from 'react';
import { playButtonBeep, playSuccessBeep, playErrorBeep } from '../../utils/sounds';

/**
 * Multi-Select Component (Q3 - IoT Sensors)
 * Players must select exactly the correct sensors
 * Only correct combination allows progression
 */
const MultiSelect = ({ question, onAnswer }) => {
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState('');

  const { options, correctCount, explanation } = question.config;

  // Handle option toggle
  const handleOptionToggle = (optionId) => {
    if (isChecking) return;
    
    playButtonBeep();
    
    if (selectedOptions.includes(optionId)) {
      setSelectedOptions(selectedOptions.filter(id => id !== optionId));
    } else {
      if (selectedOptions.length < correctCount) {
        setSelectedOptions([...selectedOptions, optionId]);
      }
    }
    setFeedback('');
  };

  // Check if selection is correct
  const handleCheck = () => {
    setIsChecking(true);
    
    const correctOptions = options.filter(opt => opt.isCorrect).map(opt => opt.id);
    const isCorrect = 
      selectedOptions.length === correctCount &&
      selectedOptions.every(id => correctOptions.includes(id));
    
    if (isCorrect) {
      setFeedback('✓ CORRECT SENSORS!');
      playSuccessBeep();
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      setFeedback('✗ INCORRECT COMBINATION!');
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

      {/* Selection counter */}
      <div className="mb-6 p-4 border-4 border-retro-accent bg-retro-secondary text-center">
        <p className="text-sm font-pixel text-retro-warning">
          Select {correctCount} sensors • Selected: {selectedOptions.length}/{correctCount}
        </p>
      </div>

      {/* Sensor options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {options.map((option) => {
          const isSelected = selectedOptions.includes(option.id);
          return (
            <button
              key={option.id}
              onClick={() => handleOptionToggle(option.id)}
              disabled={isChecking}
              className={`p-6 border-4 font-pixel text-sm transition-all ${
                isSelected
                  ? 'border-retro-success bg-retro-success text-retro-bg scale-105'
                  : 'border-retro-accent bg-retro-primary text-retro-accent hover:bg-retro-secondary'
              } ${isChecking ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              style={{
                boxShadow: isSelected ? '0 0 20px rgba(0, 255, 65, 0.5)' : '4px 4px 0px currentColor'
              }}
            >
              <div className="text-4xl mb-3">{option.icon}</div>
              <div className="leading-relaxed">{option.text}</div>
              {isSelected && (
                <div className="mt-3 text-2xl">✓</div>
              )}
            </button>
          );
        })}
      </div>

      {/* Check button */}
      <button
        onClick={handleCheck}
        disabled={isChecking || selectedOptions.length !== correctCount}
        className={`retro-button w-full mb-4 ${
          selectedOptions.length === correctCount
            ? 'bg-retro-success text-retro-bg pulse-glow'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        ✓ CHECK SELECTION
      </button>

      {/* Feedback */}
      {feedback && (
        <div
          className={`p-4 border-4 text-center font-pixel text-sm mb-4 ${
            feedback.includes('CORRECT')
              ? 'border-retro-success text-retro-success bg-retro-secondary'
              : 'border-retro-accent text-retro-accent bg-retro-primary shake'
          }`}
        >
          {feedback}
          {feedback.includes('CORRECT') && explanation && (
            <div className="mt-3 text-xs text-gray-300 leading-relaxed">
              {explanation}
            </div>
          )}
        </div>
      )}

      {/* Hint */}
      <div className="p-3 border-4 border-dashed border-gray-600 bg-retro-primary">
        <p className="text-xs font-pixel text-gray-400 text-center">
          💡 Click to select/deselect sensors • Choose exactly {correctCount} sensors
        </p>
      </div>
    </div>
  );
};

export default MultiSelect;
