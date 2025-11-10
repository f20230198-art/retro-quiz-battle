/**
 * Question Data Configuration
 * Each question has a unique ID, type, and specific configuration
 * Questions are randomized per round to prevent memorization
 */

export const QUESTIONS = [
  {
    id: 'q1',
    type: 'path-builder',
    title: 'Path Builder',
    category: 'Robotics',
    points: 10,
    description: 'Guide the robot along the correct path',
    config: {
      // Path will be randomized each round - see getRandomizedQuestion()
      targetPath: ['R', 'M', 'R', 'M', 'L'], // Default path
      buttons: ['L', 'M', 'R'],
      maxAttempts: 3,
      timeLimit: 60, // seconds
      // Visual path representation
      pathDiagram: [
        { direction: 'R', length: 3 },
        { direction: 'M', length: 3 },
        { direction: 'R', length: 3 },
        { direction: 'M', length: 4 },
        { direction: 'L', length: 3 }
      ]
    }
  },
  {
    id: 'q2',
    type: 'mcq',
    title: 'IoT Network Optimization',
    category: 'IoT',
    points: 10,
    description: 'Smart city IoT optimization challenge',
    config: {
      question: 'A smart city has 1000 IoT streetlights sending data every second. The network slows down. How can you fix it without adding new hardware?',
      options: [
        { id: 'a', text: 'Increase data rate', isCorrect: false },
        { id: 'b', text: 'Send only on status change', isCorrect: true },
        { id: 'c', text: 'Install more routers', isCorrect: false },
        { id: 'd', text: 'Compress data', isCorrect: false }
      ],
      explanation: 'Sending data only on status change (event-driven) dramatically reduces network traffic. Instead of 1000 messages/second, you only send when lights turn on/off or detect changes, reducing bandwidth by 90%+ while maintaining functionality.'
    }
  },
  {
    id: 'q3',
    type: 'multi-select',
    title: 'Sensor Selection',
    category: 'IoT',
    points: 15,
    description: 'Select the correct sensors for autonomous navigation',
    config: {
      question: 'Which TWO sensors are essential for an autonomous vehicle to not crash or lose balance?',
      options: [
        { id: 'ultrasonic', text: 'Ultrasonic Sensor (Obstacle Detection)', isCorrect: true, icon: '📡' },
        { id: 'gyroscope', text: 'Gyroscope (Balance & Orientation)', isCorrect: true, icon: '🧭' },
        { id: 'gps', text: 'GPS Module (Location Only)', isCorrect: false, icon: '🛰️' }
      ],
      correctCount: 2,
      explanation: 'Ultrasonic sensors detect obstacles to prevent crashes, and gyroscopes maintain balance and orientation to prevent tipping. GPS only provides location, not crash prevention or balance.'
    }
  },
  {
    id: 'q4',
    type: 'drag-drop',
    title: 'Web Architecture',
    category: 'Web Development',
    points: 15,
    description: 'Organize the web application components',
    config: {
      question: 'Drag the components to their correct layer in the web architecture',
      items: [
        { id: 'react', text: 'React', correctZone: 'frontend', icon: '⚛️' },
        { id: 'nodejs', text: 'Node.js', correctZone: 'backend', icon: '🟢' },
        { id: 'mongodb', text: 'MongoDB', correctZone: 'database', icon: '🍃' }
      ],
      zones: [
        { id: 'frontend', label: 'Frontend Layer' },
        { id: 'backend', label: 'Backend Layer' },
        { id: 'database', label: 'Database Layer' }
      ]
    }
  },
  {
    id: 'q5',
    type: 'sequence',
    title: 'Data Flow Order',
    category: 'Web Development',
    points: 15,
    description: 'Arrange the web app data flow in correct order',
    config: {
      question: 'Order the steps of a typical web application data flow',
      items: [
        { id: 'input', text: 'User Input', order: 1, icon: '⌨️' },
        { id: 'processing', text: 'Data Processing', order: 2, icon: '⚙️' },
        { id: 'storage', text: 'Database Storage', order: 3, icon: '💾' },
        { id: 'retrieval', text: 'Data Retrieval', order: 4, icon: '🔍' },
        { id: 'output', text: 'Display Output', order: 5, icon: '📺' }
      ]
    }
  },
  {
    id: 'q6',
    type: 'mcq',
    title: 'DNA Transcription',
    category: 'Bioinformatics',
    points: 10,
    description: 'Convert DNA sequence to RNA',
    config: {
      question: 'What is the RNA sequence transcribed from DNA: ATGC?',
      options: [
        { id: 'a', text: 'UACG', isCorrect: true },
        { id: 'b', text: 'TAGC', isCorrect: false },
        { id: 'c', text: 'AUGC', isCorrect: false },
        { id: 'd', text: 'ATGC', isCorrect: false }
      ],
      explanation: 'In transcription, A→U, T→A, G→C, C→G. So ATGC becomes UACG.',
      hint: 'Base Pairing Rules: A→U, T→A, G→C, C→G'
    }
  },
  {
    id: 'q7',
    type: 'mcq',
    title: 'Species Classification',
    category: 'Taxonomy',
    points: 10,
    description: 'Identify the correct taxonomic group',
    config: {
      question: 'Which of these animals belongs to the same family as a house cat?',
      options: [
        { id: 'a', text: '🐅 Tiger', isCorrect: true },
        { id: 'b', text: '🐺 Wolf', isCorrect: false },
        { id: 'c', text: '🐻 Bear', isCorrect: false },
        { id: 'd', text: '🦊 Fox', isCorrect: false }
      ],
      explanation: 'Tigers and house cats both belong to the Felidae family (cats).'
    }
  },
  // AI Detection Questions
  {
    id: 'q8',
    type: 'real-vs-ai-chat',
    title: 'Real vs AI Chat',
    category: 'Artificial Intelligence',
    points: 15,
    description: 'Identify which conversation is real',
    config: {
      question: 'Which conversation is between real humans?',
      chatA: {
        messages: [
          { sender: 'right', text: 'Yooo what\'s good' },
          { sender: 'left', text: 'Nothing much.. wbu?' },
          { sender: 'right', text: 'I was planning on a walk but it\'s too damn hot outside ☀️😅' },
          { sender: 'left', text: 'Yea true.. try going for gym instead' },
          { sender: 'right', text: 'Yeaa I have been doomscrolling for 4 hours😭😭 so I need to go out to some civilized zone' },
          { sender: 'left', text: 'Yeaa samee.. what about we going together' },
          { sender: 'left', text: 'I\'m bored too' },
          { sender: 'right', text: 'Yea too much on Insta let\'s gooo' },
          { sender: 'left', text: 'Yeee let\'s goo 😘' }
        ],
        isReal: true
      },
      chatB: {
        messages: [
          { sender: 'right', text: 'Yooo what\'s good' },
          { sender: 'left', text: 'Not much, just hanging out – what\'s good with you?' },
          { sender: 'right', text: 'I was planning on a walk but it\'s too damn hot outside ☀️😅' },
          { sender: 'left', text: 'Ugh tell me about it – my walk turned into a sprint back to AC 😂 What did you want to do on your walk?' },
          { sender: 'right', text: 'Nah fam I have been doomscrolling from the past 4 hours 😭😭 so I need to go out to some civilized zone' },
          { sender: 'left', text: 'Doomscrolling is my love language. What were you doomscrolling about?' },
          { sender: 'right', text: 'Doomscrolling in Insta bruh no sense just go on and on' }
        ],
        isReal: false
      },
      explanation: 'The real conversation (Chat A) uses very casual slang (Yooo, wbu, Yeaa, samee), inconsistent grammar, emojis, and natural flow with topic jumps. The AI conversation (Chat B) is more structured, uses complete sentences, asks follow-up questions, and maintains perfect grammar even when trying to sound casual.'
    }
  },
  {
    id: 'q10',
    type: 'password-builder',
    title: 'Password Security',
    category: 'Cybersecurity',
    points: 15,
    description: 'Create a strong password',
    config: {
      question: 'Create a password that meets all security requirements',
      rules: [
        { id: 'length', text: 'At least 8 characters', regex: /.{8,}/ },
        { id: 'uppercase', text: 'At least one uppercase letter', regex: /[A-Z]/ },
        { id: 'lowercase', text: 'At least one lowercase letter', regex: /[a-z]/ },
        { id: 'number', text: 'At least one number', regex: /[0-9]/ },
        { id: 'symbol', text: 'At least one symbol (!@#$%^&*)', regex: /[!@#$%^&*]/ }
      ],
      commonPasswords: ['password', '12345678', 'qwerty', 'admin', 'letmein'],
      strengthLevels: {
        weak: { min: 0, max: 2, color: 'red', label: 'Weak' },
        medium: { min: 3, max: 4, color: 'yellow', label: 'Medium' },
        strong: { min: 5, max: 5, color: 'green', label: 'Strong' }
      }
    }
  }
];

/**
 * Randomize question order for each round
 */
export const getRandomizedQuestions = () => {
  return QUESTIONS.sort(() => Math.random() - 0.5);
};

/**
 * Get question by ID
 */
export const getQuestionById = (id) => {
  return QUESTIONS.find(q => q.id === id);
};

/**
 * Calculate total possible points
 */
export const getTotalPoints = () => {
  return QUESTIONS.reduce((sum, q) => sum + q.points, 0);
};

/**
 * Shuffle array using Fisher-Yates algorithm
 */
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Predefined robot paths - 5 variations, all exactly 5 steps
 * Rotates through these paths instead of random generation
 */
const PREDEFINED_PATHS = [
  {
    targetPath: ['R', 'M', 'R', 'M', 'L'],
    pathDiagram: [
      { direction: 'R', length: 3 },
      { direction: 'M', length: 3 },
      { direction: 'R', length: 3 },
      { direction: 'M', length: 4 },
      { direction: 'L', length: 3 }
    ]
  },
  {
    targetPath: ['L', 'R', 'M', 'L', 'R'],
    pathDiagram: [
      { direction: 'L', length: 3 },
      { direction: 'R', length: 4 },
      { direction: 'M', length: 3 },
      { direction: 'L', length: 3 },
      { direction: 'R', length: 3 }
    ]
  },
  {
    targetPath: ['M', 'L', 'M', 'R', 'M'],
    pathDiagram: [
      { direction: 'M', length: 3 },
      { direction: 'L', length: 3 },
      { direction: 'M', length: 4 },
      { direction: 'R', length: 3 },
      { direction: 'M', length: 3 }
    ]
  },
  {
    targetPath: ['R', 'L', 'R', 'M', 'L'],
    pathDiagram: [
      { direction: 'R', length: 3 },
      { direction: 'L', length: 3 },
      { direction: 'R', length: 4 },
      { direction: 'M', length: 3 },
      { direction: 'L', length: 3 }
    ]
  },
  {
    targetPath: ['L', 'M', 'R', 'L', 'M'],
    pathDiagram: [
      { direction: 'L', length: 3 },
      { direction: 'M', length: 3 },
      { direction: 'R', length: 3 },
      { direction: 'L', length: 4 },
      { direction: 'M', length: 3 }
    ]
  }
];

// Counter to track which path to use next
let pathCounter = 0;

/**
 * Get next robot path from predefined set
 * Rotates through 5 predefined paths
 */
const getNextPath = () => {
  const path = PREDEFINED_PATHS[pathCounter];
  pathCounter = (pathCounter + 1) % PREDEFINED_PATHS.length; // Rotate 0-4
  return { ...path }; // Return copy
};

/**
 * Get randomized question with shuffled options (for MCQ) or randomized path (for robot)
 */
export const getRandomizedQuestion = (question) => {
  const randomized = JSON.parse(JSON.stringify(question)); // Deep clone
  
  // Randomize MCQ options order
  if (question.type === 'mcq' && randomized.config.options) {
    randomized.config.options = shuffleArray(randomized.config.options);
  }
  
  // Rotate through predefined robot paths
  if (question.type === 'path-builder') {
    const { targetPath, pathDiagram } = getNextPath();
    randomized.config.targetPath = targetPath;
    randomized.config.pathDiagram = pathDiagram;
  }
  
  return randomized;
};
