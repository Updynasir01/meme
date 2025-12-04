# 🚀 Quick Setup Guide

## Step 1: Install Frontend Dependencies

```bash
npm install
```

## Step 2: Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

## Step 3: Add Meme Images

Place your meme images in `public/memes/` directory:
- `meme1.jpg`
- `meme2.jpg`
- `meme3.jpg`
- ...
- `meme150.jpg`

**Note:** You can start with fewer memes (e.g., 10-20) for testing. The game will work with any number of memes, but it's designed to load 1-150.

## Step 4: Start the Backend Server

Open a terminal and run:

```bash
cd server
npm start
```

The server will run on `http://localhost:5000`

## Step 5: Start the Frontend

Open a **new terminal** and run:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Step 6: Test the Game

1. Open `http://localhost:3000` in your browser
2. Click "Create Room" and enter your name
3. Open another tab/window and click "Join Room"
4. Enter the room code and a different name
5. In the first tab (admin), click "Start Game"
6. Play a round!

## Troubleshooting

- **Port already in use?** Change the port in `vite.config.js` (frontend) or `server/index.js` (backend)
- **Socket connection errors?** Make sure both servers are running
- **Meme images not loading?** Check that images are in `public/memes/` with correct naming

## Development Tips

- Use `npm run dev` in the server folder for auto-reload
- The game uses in-memory storage, so rooms are lost when the server restarts
- All game logic is in `server/index.js`

