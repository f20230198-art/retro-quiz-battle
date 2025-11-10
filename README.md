# 🎮 Retro Quiz Battle

A retro-styled, 2-player interactive quiz game built with React and Tailwind CSS. Features 9 tech-focused questions, real-time synchronization, a 90-second timer, and an authentic 8-bit aesthetic.

![React](https://img.shields.io/badge/React-18.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Table of Contents
- [Features](#-features)
- [Demo](#-demo)
- [Screenshots](#-screenshots)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Running Locally](#-running-locally)
- [Deployment](#-deployment)
- [How to Play](#-how-to-play)
- [Question Types](#-question-types)
- [Project Structure](#-project-structure)
- [Customization](#-customization)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

- **9 Interactive Questions** across various tech domains (Robotics, IoT, Web Dev, Bioinformatics, AI, Cybersecurity)
- **Multiple Question Types**: Path Builder, MCQ, Multi-select, Drag-drop, Sequence, Password Builder, Real vs AI Chat
- **90-Second Timer** with auto-end and color-coded countdown
- **Auto-Win System** - Complete all 9 questions to win instantly!
- **Dynamic Randomization**:
  - MCQ options shuffle each time
  - Robot path rotates through 5 predefined paths (all 5 steps, no overlap)
- **Real-time Synchronization** using localStorage
- **3 Roles**: Player 1, Player 2, and Admin
- **Retro 8-bit Design** with pixel fonts, neon colors, clouds, and trees
- **Sound Effects** using Web Audio API
- **Responsive Design** for desktop and mobile
- **Score Tracking** with real-time updates
- **Admin Controls** for game management, pause, reset rounds, monitor scores
- **8-bit Retro Style**: Pixel fonts, retro colors, animated backgrounds
- **Modular Design**: Easy to add new questions (Q8-Q9 placeholders ready)

## 📚 Question Types (9 Total - 125 Points)

1. **Path Builder** (Q1) - Robotics: 5-step paths that rotate through 5 variations - 10 pts
2. **MCQ** (Q2) - IoT Network Optimization - 10 pts
3. **Multi-Select** (Q3) - IoT Sensors for autonomous vehicles - 15 pts
4. **Drag & Drop** (Q4) - Web Architecture layers - 15 pts
5. **Sequence** (Q5) - Web Dev Data Flow ordering - 15 pts
6. **MCQ** (Q6) - DNA Base Pairing (Bioinformatics) - 15 pts
7. **MCQ** (Q7) - Animal Classification (Taxonomy) - 10 pts
8. **Real vs AI Chat** (Q8) - Identify real human conversation - 15 pts
9. **Password Builder** (Q10) - Cybersecurity password creation - 15 pts

## 🎬 Demo

**Live Demo**: [Deploy your own!](#-deployment)

## 📸 Screenshots

### Role Selection Screen
Choose between Player 1, Player 2, or Admin role.

### Question Selection Menu
Players can select any question in any order.

### Gameplay
Interactive questions with real-time scoring and timer.

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS 3.x
- **State Management**: localStorage (real-time sync)
- **Typography**: Press Start 2P (8-bit pixel font)
- **Sound**: Web Audio API
- **Build Tool**: Create React App
- **Deployment**: Netlify / Vercel / GitHub Pages

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/retro-quiz-battle.git
cd retro-quiz-battle
```

### Install Dependencies
```bash
npm install
```

## 🚀 Running Locally

### Development Mode
```bash
npm start
```
- Opens at `http://localhost:3000`
- Hot reload enabled
- Development tools active

### Production Build
```bash
npm run build
```
- Creates optimized build in `build/` folder
- Minified and optimized for performance

### Test Production Build Locally
```bash
npm install -g serve
serve -s build
```
Opens at `http://localhost:3000`

## 🌐 Deploy Online (Access from Anywhere!)

### Quick Deploy to Netlify (FREE - 2 minutes):

```bash
# 1. Build your app
npm run build

# 2. Go to https://app.netlify.com/drop
# 3. Drag the 'build' folder
# 4. Done! Get your URL
```

**Your app will be live at**: `https://your-site-name.netlify.app`

📖 **Full deployment guide**: See `DEPLOYMENT_GUIDE.md`

### Benefits of Hosting:
- ✅ Access from anywhere (no local server needed)
- ✅ Share one link with all players
- ✅ Works on any device with internet
- ✅ Free forever
- ✅ Automatic HTTPS

## 🎮 How to Play

### Setup (3 Devices Recommended)
1. **Device 1**: Open browser → Select "Player 1" → Enter name → Click READY
2. **Device 2**: Open browser → Select "Player 2" → Enter name → Click READY  
3. **Device 3**: Open browser → Select "Admin" → Wait for both players → Click START GAME

### Gameplay
1. **Timer starts** at 1:30 (90 seconds)
2. **Players select questions** from the menu (can choose any order)
3. **Answer questions** - each correct answer adds points
4. **Win conditions**:
   - Complete all 9 questions → **Instant win!** 🏆
   - OR highest score when timer reaches 0:00

### Multi-Device Setup (Local Network)

#### Option 1: Same WiFi Network
1. **Start server** on main device:
   ```bash
   npm start
   ```
2. **Note the IP address** shown in terminal:
   ```
   On Your Network:  http://192.168.1.XXX:3000
   ```
3. **Other devices** open that IP in browser
4. **All devices** must be on same WiFi

#### Option 2: Deployed Version (Recommended)
1. **Deploy** to Netlify/Vercel (see [Deployment](#-deployment))
2. **Share URL** with all players
3. **Works from anywhere** - no WiFi restrictions!

### Game Mechanics

**Timer**: 90 seconds per round
- Yellow warning at 30s remaining
- Red blinking at 10s remaining
- Auto-ends at 0:00

**Scoring**:
- Each question worth 10-15 points
- Total: 125 points available
- Correct answers only

**Win Conditions**:
1. Complete all 9 questions → **Instant Win!** 🏆
2. OR highest score when timer reaches 0:00

**Dynamic Features**:
- MCQ options shuffle each time
- Robot path rotates through 5 variations
- Questions can be answered in any order

## 📁 Project Structure

```
retro-quiz-battle/
├── public/
│   ├── index.html           # Main HTML file
│   ├── _redirects           # Netlify SPA routing
│   └── netlify.toml         # Netlify config
├── src/
│   ├── components/
│   │   ├── RoleSelector.jsx      # Role selection screen
│   │   ├── PlayerView.jsx        # Player interface
│   │   ├── AdminPanel.jsx        # Admin controls
│   │   └── questions/            # Question components
│   │       ├── PathBuilder.jsx   # Q1: Robot path
│   │       ├── MCQ.jsx           # Q2, Q6, Q7: Multiple choice
│   │       ├── MultiSelect.jsx   # Q3: Multi-select
│   │       ├── DragDrop.jsx      # Q4: Drag & drop
│   │       ├── Sequence.jsx      # Q5: Ordering
│   │       ├── PasswordBuilder.jsx # Q10: Password
│   │       └── RealVsAIChat.jsx  # Q8: AI detection
│   ├── data/
│   │   └── questions.js          # All question data
│   ├── utils/
│   │   ├── gameState.js          # State management
│   │   └── sounds.js             # Sound effects
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Retro background styles
│   ├── index.js                  # Entry point
│   └── index.css                 # Global styles
├── package.json
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js
├── .gitignore
├── README.md
├── DEPLOYMENT_GUIDE.md           # Deployment instructions
├── QUICK_DEPLOY.md               # Quick deploy guide
└── HOSTING_SUMMARY.md            # Hosting options
│   │   ├── questions/   # Individual question components
│   │   ├── AdminPanel.jsx
│   │   ├── PlayerView.jsx
│   │   └── RoleSelector.jsx
│   ├── data/            # Question data and configurations
│   ├── utils/           # Utility functions and state management
│   ├── App.jsx          # Main application component
│   ├── App.css          # Global styles
│   └── index.js         # Entry point
├── package.json
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Adding New Questions

1. Open `src/data/questions.js`
2. Add new question object to `QUESTIONS` array:
   ```javascript
   {
     id: 'q11',
     type: 'mcq',
     title: 'Your Question Title',
     category: 'Category',
     points: 15,
     description: 'Short description',
     config: {
       question: 'Your question here?',
       options: [
         { id: 'a', text: 'Option A', isCorrect: false },
         { id: 'b', text: 'Option B', isCorrect: true }
       ],
       explanation: 'Why this is correct...'
     }
   }
   ```

### Customizing Colors

Edit `tailwind.config.js`:
```javascript
colors: {
  'retro-primary': '#0f0f1e',    // Dark background
  'retro-secondary': '#1a1a2e',  // Card background
  'retro-accent': '#00ff41',     // Neon green
  'retro-warning': '#ffcc00',    // Yellow
  'retro-error': '#ff0055',      // Red
  'retro-success': '#00ff88'     // Success green
}

```bash
# Build for production
npm run build

# Deploy to hosting service (Netlify, Vercel, etc.)
```

## 📝 License

MIT License - Feel free to use and modify!

## 🤝 Contributing

Contributions welcome! Please follow the modular code structure and comment your changes.

---

Built with ❤️ using React and Tailwind CSS
