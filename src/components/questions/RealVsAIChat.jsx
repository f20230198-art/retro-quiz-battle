import React, { useState } from 'react';
import { playButtonBeep, playSuccessBeep, playErrorBeep } from '../../utils/sounds';

/**
 * Real vs AI Chat Component (Q8)
 * Players identify which conversation is between real humans
 * Side-by-side chat comparison with visual feedback
 */
const RealVsAIChat = ({ question, onAnswer }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  const { chatA, chatB, explanation } = question.config;

  // Handle chat selection
  const handleChatSelect = (chatId) => {
    if (isChecking) return;
    
    playButtonBeep();
    setSelectedChat(chatId);
    setIsChecking(true);

    const selectedChatData = chatId === 'A' ? chatA : chatB;
    const isCorrect = selectedChatData.isReal;

    if (isCorrect) {
      playSuccessBeep();
      setTimeout(() => {
        onAnswer(true, question.points);
      }, 1500);
    } else {
      playErrorBeep();
      setTimeout(() => {
        onAnswer(false, question.points);
      }, 2000);
    }
  };

  // Render chat messages
  const renderChat = (chat, chatId) => {
    return (
      <div
        onClick={() => handleChatSelect(chatId)}
        className={`flex-1 p-4 border-4 cursor-pointer transition-all ${
          selectedChat === chatId
            ? chat.isReal
              ? 'border-retro-success bg-retro-success bg-opacity-20 scale-105'
              : 'border-retro-accent bg-retro-accent bg-opacity-20 shake'
            : 'border-retro-accent bg-retro-primary hover:bg-retro-secondary'
        } ${isChecking ? 'cursor-not-allowed' : ''}`}
        style={{
          boxShadow: selectedChat === chatId ? 'none' : '4px 4px 0px currentColor',
          minHeight: '400px'
        }}
      >
        <h3 className="text-sm font-pixel text-retro-warning mb-4 text-center">
          CHAT {chatId}
        </h3>
        <div className="space-y-2">
          {chat.messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'right' ? 'justify-end' : 'justify-start'}`}
              style={{ animation: `slideInUp 0.2s ease-out ${index * 0.05}s both` }}
            >
              <div
                className={`max-w-[80%] px-3 py-2 rounded-lg font-pixel text-xs ${
                  msg.sender === 'right'
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-700 text-gray-200'
                }`}
                style={{
                  borderRadius: msg.sender === 'right' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  wordBreak: 'break-word'
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>
        
        {/* Selection indicator */}
        {selectedChat === chatId && (
          <div className="mt-4 text-center">
            <div className={`text-2xl ${chat.isReal ? 'text-retro-success' : 'text-retro-accent'}`}>
              {chat.isReal ? '✓ REAL' : '✗ AI'}
            </div>
          </div>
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
          {question.config.question}
        </p>
      </div>

      {/* Icon */}
      <div className="mb-6 text-center">
        <div className="text-6xl mb-2">💬</div>
        <p className="text-xs font-pixel text-gray-400">
          Click the conversation between real humans
        </p>
      </div>

      {/* Side-by-side chats */}
      <div className="flex gap-4 mb-6 flex-col md:flex-row">
        {renderChat(chatA, 'A')}
        {renderChat(chatB, 'B')}
      </div>

      {/* Explanation */}
      {isChecking && explanation && (
        <div className="p-4 border-4 border-retro-success bg-retro-secondary">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <h3 className="text-xs font-pixel text-retro-success mb-2">
                EXPLANATION
              </h3>
              <p className="text-xs font-pixel text-gray-300 leading-relaxed">
                {explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hint */}
      {!isChecking && (
        <div className="p-3 border-4 border-dashed border-gray-600 bg-retro-primary">
          <p className="text-xs font-pixel text-gray-400 text-center leading-relaxed">
            💡 Look for casual language, abbreviations, emojis, and natural conversation flow
          </p>
        </div>
      )}
    </div>
  );
};

export default RealVsAIChat;
