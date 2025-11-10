import React, { useState, useEffect } from 'react';
import { playButtonBeep, playSuccessBeep } from '../../utils/sounds';

/**
 * Password Builder Component (Q10 - Cybersecurity)
 * Players create a strong password meeting all requirements
 * Real-time validation with visual feedback
 */
const PasswordBuilder = ({ question, onAnswer }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ruleStatus, setRuleStatus] = useState({});
  const [strength, setStrength] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { rules, commonPasswords, strengthLevels } = question.config;

  // Validate password against all rules
  useEffect(() => {
    const status = {};
    let passedCount = 0;

    rules.forEach(rule => {
      const passed = rule.regex.test(password);
      status[rule.id] = passed;
      if (passed) passedCount++;
    });

    // Check for common passwords
    const isCommon = commonPasswords.some(common => 
      password.toLowerCase().includes(common.toLowerCase())
    );
    
    if (isCommon) {
      passedCount = Math.max(0, passedCount - 2); // Penalty for common passwords
    }

    setRuleStatus(status);

    // Calculate strength
    if (password.length === 0) {
      setStrength(null);
    } else if (passedCount >= strengthLevels.strong.min) {
      setStrength('strong');
    } else if (passedCount >= strengthLevels.medium.min) {
      setStrength('medium');
    } else {
      setStrength('weak');
    }
  }, [password, rules, commonPasswords, strengthLevels]);

  // Handle password change
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  // Handle submit
  const handleSubmit = () => {
    if (strength !== 'strong') return;
    
    setIsSubmitting(true);
    playSuccessBeep();
    
    setTimeout(() => {
      onAnswer(true, question.points);
    }, 1500);
  };

  // Get strength color
  const getStrengthColor = () => {
    if (!strength) return 'gray';
    switch (strength) {
      case 'strong':
        return 'retro-success';
      case 'medium':
        return 'retro-warning';
      case 'weak':
        return 'retro-accent';
      default:
        return 'gray';
    }
  };

  // Get strength label
  const getStrengthLabel = () => {
    if (!strength) return 'ENTER PASSWORD';
    return strengthLevels[strength].label.toUpperCase();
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

      {/* Security icon */}
      <div className="mb-6 text-center">
        <div className="text-6xl mb-2">🔐</div>
        <p className="text-xs font-pixel text-gray-400">
          Create a strong password
        </p>
      </div>

      {/* Password input */}
      <div className="mb-6">
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter password..."
            disabled={isSubmitting}
            className="retro-input w-full pr-16"
            autoFocus
          />
          <button
            onClick={() => {
              playButtonBeep();
              setShowPassword(!showPassword);
            }}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-2xl"
            disabled={isSubmitting}
          >
            {showPassword ? '👁️' : '🔒'}
          </button>
        </div>
      </div>

      {/* Strength indicator */}
      {password && (
        <div className="mb-6 p-4 border-4 border-current bg-retro-secondary text-center"
          style={{ borderColor: `var(--${getStrengthColor()})` }}
        >
          <div className="text-sm font-pixel mb-2"
            style={{ color: `var(--${getStrengthColor()})` }}
          >
            STRENGTH: {getStrengthLabel()}
          </div>
          <div className="flex gap-2 justify-center">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`w-12 h-3 border-2 ${
                  level <= Object.values(ruleStatus).filter(Boolean).length
                    ? `bg-${getStrengthColor()} border-${getStrengthColor()}`
                    : 'bg-gray-700 border-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Requirements checklist */}
      <div className="mb-6 p-4 border-4 border-retro-accent bg-retro-primary">
        <h3 className="text-sm font-pixel text-retro-accent mb-3">
          REQUIREMENTS
        </h3>
        <div className="space-y-2">
          {rules.map((rule) => {
            const passed = ruleStatus[rule.id];
            return (
              <div
                key={rule.id}
                className={`flex items-center gap-3 text-xs font-pixel ${
                  passed ? 'text-retro-success' : 'text-gray-400'
                }`}
              >
                <span className="text-lg">
                  {passed ? '✓' : '○'}
                </span>
                <span>{rule.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit button */}
      <button
        onClick={handleSubmit}
        disabled={isSubmitting || strength !== 'strong'}
        className={`retro-button w-full mb-4 ${
          strength === 'strong'
            ? 'bg-retro-success text-retro-bg pulse-glow'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        {strength === 'strong' ? '✓ SUBMIT PASSWORD' : '🔒 STRENGTHEN PASSWORD'}
      </button>

      {/* Success feedback */}
      {isSubmitting && (
        <div className="p-4 border-4 border-retro-success text-center font-pixel text-sm text-retro-success bg-retro-secondary slide-in-up">
          🎉 STRONG PASSWORD CREATED!
        </div>
      )}

      {/* Hint */}
      <div className="p-3 border-4 border-dashed border-gray-600 bg-retro-primary">
        <p className="text-xs font-pixel text-gray-400 text-center leading-relaxed">
          💡 Mix uppercase, lowercase, numbers & symbols • Avoid common words
        </p>
      </div>
    </div>
  );
};

export default PasswordBuilder;
