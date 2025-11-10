/**
 * Sound Effects Manager
 * Handles 8-bit retro sound effects
 * Falls back gracefully if sound files are not available
 */

const SOUNDS = {
  correct: '/sounds/correct.mp3',
  incorrect: '/sounds/incorrect.mp3',
  complete: '/sounds/complete.mp3',
  button: '/sounds/button.mp3',
};

// Audio cache
const audioCache = {};

/**
 * Preload sound files
 */
export const preloadSounds = () => {
  Object.entries(SOUNDS).forEach(([key, path]) => {
    try {
      const audio = new Audio(path);
      audio.preload = 'auto';
      audioCache[key] = audio;
    } catch (error) {
      console.warn(`Could not preload sound: ${key}`, error);
    }
  });
};

/**
 * Play sound effect
 */
export const playSound = (soundName) => {
  try {
    // Check if sound exists in cache
    if (audioCache[soundName]) {
      const audio = audioCache[soundName].cloneNode();
      audio.volume = 0.5; // 50% volume
      audio.play().catch(err => {
        console.warn(`Could not play sound: ${soundName}`, err);
      });
    } else {
      // Try to create and play on the fly
      const audio = new Audio(SOUNDS[soundName]);
      audio.volume = 0.5;
      audio.play().catch(err => {
        console.warn(`Could not play sound: ${soundName}`, err);
      });
    }
  } catch (error) {
    console.warn(`Error playing sound: ${soundName}`, error);
  }
};

/**
 * Play correct answer sound
 */
export const playCorrect = () => playSound('correct');

/**
 * Play incorrect answer sound
 */
export const playIncorrect = () => playSound('incorrect');

/**
 * Play completion sound
 */
export const playComplete = () => playSound('complete');

/**
 * Play button click sound
 */
export const playButton = () => playSound('button');

/**
 * Generate beep sound programmatically (fallback)
 * Uses Web Audio API to create 8-bit style beeps
 */
export const generateBeep = (frequency = 440, duration = 200, type = 'square') => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type; // 'square' for 8-bit sound
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
  } catch (error) {
    console.warn('Could not generate beep:', error);
  }
};

/**
 * Play success beep (high pitch)
 */
export const playSuccessBeep = () => {
  generateBeep(800, 150, 'square');
  setTimeout(() => generateBeep(1000, 150, 'square'), 150);
};

/**
 * Play error beep (low pitch)
 */
export const playErrorBeep = () => {
  generateBeep(200, 300, 'square');
};

/**
 * Play button beep
 */
export const playButtonBeep = () => {
  generateBeep(600, 50, 'square');
};
