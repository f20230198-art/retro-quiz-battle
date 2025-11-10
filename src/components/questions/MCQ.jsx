import React, { useState } from 'react';
import { playButtonBeep } from '../../utils/sounds';

/**
 * Multiple Choice Question Component
 * Used for Q2 (IoT), Q6 (Bioinformatics), Q7 (Taxonomy)
 */
const MCQ = ({ question, onAnswer }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleOptionClick = (option) => {
    playButtonBeep();
    setSelectedOption(option.id);
    
    if (option.isCorrect) {
      setShowExplanation(true);
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      setTimeout(() => {
        onAnswer(false, question.points);
      }, 1000);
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

      {/* Options */}
      <div className="space-y-3">
        {question.config.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleOptionClick(option)}
            disabled={selectedOption !== null}
            className={`w-full p-4 border-4 font-pixel text-sm text-left transition-all ${
              selectedOption === option.id
                ? option.isCorrect
                  ? 'border-retro-success bg-retro-success text-retro-bg'
                  : 'border-retro-accent bg-retro-accent text-white shake'
                : 'border-retro-accent bg-retro-primary text-retro-accent hover:bg-retro-secondary'
            } ${selectedOption !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
            style={{
              boxShadow: selectedOption === option.id ? 'none' : '4px 4px 0px currentColor'
            }}
          >
            <span className="mr-3">{option.id.toUpperCase()}.</span>
            {option.text}
          </button>
        ))}
      </div>

      {/* Hint tooltip (if available) */}
      {question.config.hint && !selectedOption && (
        <div className="mt-6 p-4 border-4 border-dashed border-retro-warning bg-retro-secondary">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="text-xs font-pixel text-retro-warning mb-2">
                HINT
              </h3>
              <p className="text-xs font-pixel text-gray-300 leading-relaxed">
                {question.config.hint}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Explanation */}
      {showExplanation && question.config.explanation && (
        <div className="mt-6 p-4 border-4 border-retro-success bg-retro-secondary"
          style={{ animation: 'slideInUp 0.3s ease-out' }}
        >
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="text-xs font-pixel text-retro-success mb-2">
                EXPLANATION
              </h3>
              <p className="text-xs font-pixel text-gray-300 leading-relaxed">
                {question.config.explanation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MCQ;
