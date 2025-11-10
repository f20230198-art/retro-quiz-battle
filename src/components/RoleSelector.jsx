import React from 'react';
import { playButtonBeep } from '../utils/sounds';

/**
 * Role Selector Component
 * Allows users to choose their role: Player 1, Player 2, or Admin
 */
const RoleSelector = ({ onRoleSelect }) => {
  const handleRoleClick = (role) => {
    playButtonBeep();
    onRoleSelect(role);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Stars background */}
      <div className="stars"></div>
      
      <div className="content-container">
        <div className="retro-container text-center">
          {/* Title */}
          <div className="mb-12 slide-in-up">
            <h1 className="text-4xl md:text-6xl font-pixel text-retro-accent mb-4 pulse-glow">
              🎮 RETRO QUIZ
            </h1>
            <p className="text-sm md:text-base font-pixel text-retro-success">
              BATTLE OF THE BRAINS
            </p>
          </div>

          {/* Role selection cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Player 1 */}
            <div className="retro-card slide-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="text-6xl mb-4">🎮</div>
              <h2 className="text-xl font-pixel text-retro-success mb-4">
                PLAYER 1
              </h2>
              <p className="text-xs font-pixel text-gray-300 mb-6 leading-relaxed">
                Join as first player on laptop
              </p>
              <button
                onClick={() => handleRoleClick('player1')}
                className="retro-button bg-retro-success text-retro-bg w-full"
              >
                SELECT
              </button>
            </div>

            {/* Player 2 */}
            <div className="retro-card slide-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-xl font-pixel text-retro-warning mb-4">
                PLAYER 2
              </h2>
              <p className="text-xs font-pixel text-gray-300 mb-6 leading-relaxed">
                Join as second player on laptop
              </p>
              <button
                onClick={() => handleRoleClick('player2')}
                className="retro-button bg-retro-warning text-retro-bg w-full"
              >
                SELECT
              </button>
            </div>

            {/* Admin */}
            <div className="retro-card slide-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-6xl mb-4">👑</div>
              <h2 className="text-xl font-pixel text-retro-accent mb-4">
                ADMIN
              </h2>
              <p className="text-xs font-pixel text-gray-300 mb-6 leading-relaxed">
                Control game on mobile device
              </p>
              <button
                onClick={() => handleRoleClick('admin')}
                className="retro-button bg-retro-accent text-white w-full"
              >
                SELECT
              </button>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-12 retro-card max-w-2xl mx-auto slide-in-up" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-lg font-pixel text-retro-accent mb-4">
              📋 HOW TO PLAY
            </h3>
            <div className="text-xs font-pixel text-gray-300 space-y-3 text-left leading-relaxed">
              <p>1. Open this app on 3 devices (2 laptops + 1 mobile)</p>
              <p>2. Each device selects their role</p>
              <p>3. Players enter their names</p>
              <p>4. Admin starts the game</p>
              <p>5. Answer questions to earn points</p>
              <p>6. Highest score wins! 🏆</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;
