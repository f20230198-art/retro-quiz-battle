# ⚡ Firebase Quick Start - 15 Minutes to Cross-Device Sync

## 🎯 Goal
Enable your quiz app to work across phone + laptop with real-time sync.

---

## ✅ Step-by-Step (15 minutes total)

### 1️⃣ Create Firebase Project (5 min)
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click "Add project"
3. Name: `retro-quiz-battle`
4. Disable Google Analytics
5. Click "Create project"

### 2️⃣ Enable Realtime Database (2 min)
1. Left sidebar → **"Realtime Database"**
2. Click **"Create Database"**
3. Choose location (e.g., `us-central1`)
4. Select **"Start in test mode"**
5. Click **"Enable"**

### 3️⃣ Get Your Config (3 min)
1. Click gear icon ⚙️ → **"Project settings"**
2. Scroll to **"Your apps"**
3. Click **Web icon** (`</>`)
4. App nickname: `Retro Quiz Battle`
5. Click **"Register app"**
6. **Copy the firebaseConfig object**

### 4️⃣ Update Your Code (2 min)
1. Open `src/utils/firebase.js`
2. Replace this:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     // ...
   };
   ```
3. With your copied config:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
     authDomain: "retro-quiz-battle.firebaseapp.com",
     databaseURL: "https://retro-quiz-battle-default-rtdb.firebaseio.com",
     projectId: "retro-quiz-battle",
     storageBucket: "retro-quiz-battle.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abcdef1234567890"
   };
   ```

### 5️⃣ Switch to Firebase Version (1 min)

**Windows (PowerShell)**:
```powershell
cd "c:\Users\shhon\OneDrive - BITS PILANI\Attachments\BTF_VS_PROJECT"

# Backup old file
Rename-Item src\utils\gameState.js gameState.backup.js

# Use Firebase version
Rename-Item src\utils\gameStateWithFirebase.js gameState.js
```

**OR manually**:
1. Rename `src/utils/gameState.js` to `gameState.backup.js`
2. Rename `src/utils/gameStateWithFirebase.js` to `gameState.js`

### 6️⃣ Deploy (2 min)
```bash
git add .
git commit -m "Add Firebase real-time sync"
git push
```

Vercel will auto-deploy in ~2 minutes.

---

## 🧪 Test It!

### On Laptop:
1. Open `https://retro-quiz-battle.vercel.app`
2. Select "Player 1"
3. Enter name → Click READY

### On Phone:
1. Open `https://retro-quiz-battle.vercel.app`
2. Select "Admin"
3. **You should see Player 1 is ready!** ✅
4. Click START GAME
5. **Laptop should start!** ✅

---

## ✨ What You Get

✅ **Admin on phone** controls game  
✅ **Players on laptop** see updates instantly  
✅ **Real-time sync** across all devices  
✅ **Works from anywhere** in the world  
✅ **Free forever** (Firebase free tier)  

---

## 🆘 Troubleshooting

**"Firebase not initialized"**
→ Check you pasted YOUR config (not the placeholder)

**"Permission denied"**
→ Firebase Console → Database → Rules → Make sure test mode is on

**Data not syncing**
→ Check browser console (F12) for errors

---

## 📖 Full Guide

See `FIREBASE_SETUP.md` for detailed instructions and security setup.

---

**That's it! Your app now works across devices! 🎉**
