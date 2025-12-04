# 🔧 Troubleshooting Guide - Can't Run in Chrome

## Common Issues & Solutions

### ❌ Issue 1: "Dependencies not installed"

**Symptoms:**
- Blank page in Chrome
- Console shows "Failed to resolve module" errors
- `npm run dev` fails

**Solution:**
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

---

### ❌ Issue 2: "Dev server not running"

**Symptoms:**
- Chrome shows "This site can't be reached"
- Connection refused error

**Solution:**
1. **Start the backend server first:**
   ```bash
   cd server
   npm start
   ```
   You should see: `Server running on port 5000`

2. **In a NEW terminal, start the frontend:**
   ```bash
   npm run dev
   ```
   You should see: `Local: http://localhost:3000`

3. **Then open Chrome and go to:** `http://localhost:3000`

---

### ❌ Issue 3: "Port already in use"

**Symptoms:**
- Error: "Port 3000 is already in use"
- Error: "Port 5000 is already in use"

**Solution:**

**Option A - Kill the process using the port:**
```bash
# Windows PowerShell
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Option B - Change the port:**

Edit `vite.config.js`:
```js
server: {
  port: 3001,  // Change from 3000 to 3001
  // ...
}
```

Edit `server/index.js`:
```js
const PORT = process.env.PORT || 5001  // Change from 5000 to 5001
```

---

### ❌ Issue 4: "Socket.IO connection failed"

**Symptoms:**
- Page loads but shows connection errors
- Console shows: "WebSocket connection failed"
- "Failed to connect to server"

**Solution:**
1. Make sure **BOTH** servers are running:
   - Backend on port 5000
   - Frontend on port 3000

2. Check Chrome console (F12) for specific errors

3. Verify the backend is actually running:
   - Open `http://localhost:5000` in Chrome
   - You should see a connection (even if it's just Socket.IO handshake)

---

### ❌ Issue 5: "Module not found" or "Cannot find module"

**Symptoms:**
- Red errors in Chrome console
- "Failed to resolve import"

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
rm package-lock.json
npm install

# Same for server
cd server
rm -rf node_modules
rm package-lock.json
npm install
cd ..
```

---

### ❌ Issue 6: "Blank white page"

**Symptoms:**
- Chrome shows blank page
- No errors in console

**Solution:**
1. Open Chrome DevTools (F12)
2. Check the Console tab for errors
3. Check the Network tab - are files loading?
4. Try hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

---

### ❌ Issue 7: "CORS errors"

**Symptoms:**
- Console shows CORS policy errors
- "Access to XMLHttpRequest blocked"

**Solution:**
The backend already has CORS enabled, but if you see this:
1. Make sure backend is running on port 5000
2. Check `server/index.js` has CORS configured
3. Restart both servers

---

## ✅ Quick Check List

Before opening Chrome, make sure:

- [ ] `npm install` completed successfully (frontend)
- [ ] `cd server && npm install` completed successfully (backend)
- [ ] Backend server is running (`cd server && npm start`)
- [ ] Frontend dev server is running (`npm run dev`)
- [ ] No port conflicts
- [ ] Chrome is opening `http://localhost:3000` (not file://)

---

## 🚀 Step-by-Step Fresh Start

If nothing works, start completely fresh:

```bash
# 1. Install frontend
npm install

# 2. Install backend
cd server
npm install
cd ..

# 3. Start backend (Terminal 1)
cd server
npm start

# 4. Start frontend (Terminal 2 - NEW TERMINAL)
npm run dev

# 5. Open Chrome
# Go to: http://localhost:3000
```

---

## 📞 Still Not Working?

**Check Chrome Console (F12):**
1. What exact error message do you see?
2. Are there any red errors?
3. What does the Network tab show?

**Common error messages:**
- `ERR_CONNECTION_REFUSED` → Server not running
- `Failed to fetch` → CORS or server issue
- `Module not found` → Dependencies not installed
- `Cannot GET /` → Wrong URL or server not running

