import React, { useState, useEffect } from 'react';
import './App.css';
import RoleSelector from './components/RoleSelector';
import PlayerView from './components/PlayerView';
import AdminPanel from './components/AdminPanel';
import { loadState, subscribeToState, resetState } from './utils/gameState';
import { preloadSounds } from './utils/sounds';

/**
 * Main App Component
 * Handles role selection and routing to appropriate views
 */
function App() {
  const [role, setRole] = useState(null); // 'player1', 'player2', or 'admin'
  const [gameState, setGameState] = useState(loadState());

  // Subscribe to game state changes
  useEffect(() => {
    // Preload sound effects
    preloadSounds();

    // Subscribe to state updates
    const unsubscribe = subscribeToState((newState) => {
      setGameState(newState);
    });

    return () => unsubscribe();
  }, []);

  // Initialize game if needed
  useEffect(() => {
    const state = loadState();
    if (!state.gameId) {
      resetState();
    }
  }, []);

  // Handle role selection
  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
  };

  // Handle role change (go back to role selection)
  const handleRoleChange = () => {
    setRole(null);
  };

  // Render appropriate view based on role
  const renderView = () => {
    if (!role) {
      return <RoleSelector onRoleSelect={handleRoleSelect} />;
    }

    switch (role) {
      case 'player1':
      case 'player2':
        return (
          <PlayerView
            playerId={role}
            gameState={gameState}
            onRoleChange={handleRoleChange}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            gameState={gameState}
            onRoleChange={handleRoleChange}
          />
        );
      default:
        return <RoleSelector onRoleSelect={handleRoleSelect} />;
    }
  };

  return (
    <div className="App min-h-screen">
      {renderView()}
    </div>
  );
}

export default App;
