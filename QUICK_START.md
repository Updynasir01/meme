# ⚡ Quick Start - Get Running in 2 Minutes

## 🎯 The Problem
You can't see the app in Chrome because the servers aren't running yet!

## ✅ The Solution (3 Simple Steps)

### Step 1: Install Dependencies

**Open PowerShell/Terminal in the project folder and run:**

```bash
npm install
```

Wait for it to finish (may take 1-2 minutes).

---

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

---

### Step 3: Start Both Servers

**You need TWO terminal windows open:**

#### Terminal 1 - Backend Server:
```bash
cd server
npm start
```
✅ You should see: `Server running on port 5000`

**Keep this terminal open!**

#### Terminal 2 - Frontend Server:
```bash
npm run dev
```
✅ You should see: `Local: http://localhost:3000`

**Keep this terminal open too!**

---

### Step 4: Open Chrome

1. Open Google Chrome
2. Go to: **http://localhost:3000**
3. You should see the MemeMash home page! 🎉

---

## ⚠️ Important Notes

- **BOTH servers must be running** at the same time
- Don't close the terminal windows while using the app
- If you see errors, check the terminal windows for messages
- The backend must start BEFORE the frontend

---

## 🐛 Still Not Working?

1. **Check if ports are in use:**
   - Close any other apps using port 3000 or 5000
   - Or change ports in `vite.config.js` and `server/index.js`

2. **Check Chrome Console:**
   - Press F12 in Chrome
   - Look at the Console tab for red errors
   - Share the error message if you need help

3. **Verify installations:**
   ```bash
   # Check if node_modules exists
   dir node_modules
   dir server\node_modules
   ```

---

## 📝 What You Should See

When everything works:
- Terminal 1: `Server running on port 5000`
- Terminal 2: `Local: http://localhost:3000`
- Chrome: Beautiful MemeMash home page with "Create Room" and "Join Room" buttons

If you see this, you're all set! 🚀

