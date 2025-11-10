import React, { useState } from 'react';
import { playButtonBeep, playSuccessBeep, playErrorBeep } from '../../utils/sounds';

/**
 * Drag and Drop Component (Q4 - Web Architecture)
 * Players drag items to correct zones
 * Uses HTML5 drag and drop API
 */
const DragDrop = ({ question, onAnswer }) => {
  const [placements, setPlacements] = useState({});
  const [draggedItem, setDraggedItem] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const [feedback, setFeedback] = useState('');

  const { items, zones } = question.config;

  // Handle drag start
  const handleDragStart = (item) => {
    setDraggedItem(item);
    playButtonBeep();
  };

  // Handle drag over (allow drop)
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drop
  const handleDrop = (e, zoneId) => {
    e.preventDefault();
    
    if (draggedItem) {
      // Remove item from previous zone if it exists
      const newPlacements = { ...placements };
      Object.keys(newPlacements).forEach(zone => {
        if (newPlacements[zone] === draggedItem.id) {
          delete newPlacements[zone];
        }
      });
      
      // Place item in new zone
      newPlacements[zoneId] = draggedItem.id;
      setPlacements(newPlacements);
      setDraggedItem(null);
      playButtonBeep();
      setFeedback('');
    }
  };

  // Handle check
  const handleCheck = () => {
    setIsChecking(true);
    
    // Check if all items are correctly placed
    const isCorrect = items.every(item => 
      placements[item.correctZone] === item.id
    );
    
    if (isCorrect) {
      setFeedback('✓ PERFECT ARCHITECTURE!');
      playSuccessBeep();
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      setFeedback('✗ INCORRECT PLACEMENT!');
      playErrorBeep();
      setTimeout(() => {
        onAnswer(false, question.points);
      }, 2000);
    }
  };

  // Get item in zone
  const getItemInZone = (zoneId) => {
    const itemId = placements[zoneId];
    return items.find(item => item.id === itemId);
  };

  // Check if item is placed
  const isItemPlaced = (itemId) => {
    return Object.values(placements).includes(itemId);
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

      {/* Available items */}
      <div className="mb-6">
        <h3 className="text-sm font-pixel text-retro-accent mb-3">
          COMPONENTS
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {items.map((item) => (
            !isItemPlaced(item.id) && (
              <div
                key={item.id}
                draggable={!isChecking}
                onDragStart={() => handleDragStart(item)}
                className={`draggable p-4 border-4 border-retro-accent bg-retro-primary text-center cursor-grab ${
                  isChecking ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{ boxShadow: '4px 4px 0px currentColor' }}
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-xs font-pixel text-retro-accent">
                  {item.text}
                </div>
              </div>
            )
          ))}
        </div>
      </div>

      {/* Drop zones */}
      <div className="space-y-4 mb-6">
        {zones.map((zone) => {
          const itemInZone = getItemInZone(zone.id);
          return (
            <div
              key={zone.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, zone.id)}
              className={`drop-zone ${draggedItem ? 'drag-over' : ''}`}
            >
              <div className="text-xs font-pixel text-retro-warning mb-3">
                {zone.label}
              </div>
              {itemInZone ? (
                <div
                  draggable={!isChecking}
                  onDragStart={() => handleDragStart(itemInZone)}
                  className="draggable p-4 border-4 border-retro-success bg-retro-secondary text-center inline-block"
                  style={{ boxShadow: '4px 4px 0px currentColor' }}
                >
                  <div className="text-3xl mb-2">{itemInZone.icon}</div>
                  <div className="text-xs font-pixel text-retro-success">
                    {itemInZone.text}
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500 font-pixel text-xs py-8">
                  Drop component here
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Check button */}
      <button
        onClick={handleCheck}
        disabled={isChecking || Object.keys(placements).length !== items.length}
        className={`retro-button w-full mb-4 ${
          Object.keys(placements).length === items.length
            ? 'bg-retro-success text-retro-bg pulse-glow'
            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
        }`}
      >
        ✓ CHECK ARCHITECTURE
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
          💡 Drag and drop components to their correct layers • Placed: {Object.keys(placements).length}/{items.length}
        </p>
      </div>
    </div>
  );
};

export default DragDrop;
