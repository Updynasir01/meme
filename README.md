# 🎮 MemeMash

A real-time multiplayer meme game where players compete to find the funniest memes for given prompts!

## 🚀 Quick Start

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## 📁 Project Structure

```
meme/
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── utils/          # Utility functions
│   └── App.jsx         # Main app component
├── server/
│   └── index.js        # Express + Socket.IO server
└── public/
    └── memes/          # Meme images (meme1.jpg - meme150.jpg)
```

## 🎯 How to Play

1. **Create or Join a Room**
   - Admin creates a room and gets a room code
   - Players join using the room code

2. **Start the Game**
   - Admin clicks "Start Game" when at least 2 players are in the lobby

3. **Play Rounds**
   - A question/prompt is shown
   - Players select the funniest meme from a grid
   - Admin sees all submissions and picks the winner
   - Winner gets a point, and the next round begins

## 📝 Adding Memes

Place your meme images in `/public/memes/` with the naming convention:
- `meme1.jpg`
- `meme2.jpg`
- `meme3.jpg`
- ...
- `meme150.jpg`

The game will automatically load all memes numbered 1-150.

## 🛠️ Tech Stack

- **Frontend**: React + Vite + TailwindCSS
- **Backend**: Node.js + Express + Socket.IO
- **Real-time**: WebSocket communication via Socket.IO

## 📦 Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm start` - Start server
- `npm run dev` - Start server with auto-reload

## 🎨 Features

- ✅ Real-time multiplayer gameplay
- ✅ Room-based game sessions
- ✅ Admin controls
- ✅ Score tracking
- ✅ Responsive UI with TailwindCSS
- ✅ Socket.IO for instant updates

## 🚧 Future Enhancements

- Game over screen with final scores
- More questions/prompts
- Custom meme upload
- Player avatars
- Chat functionality
- Room persistence

