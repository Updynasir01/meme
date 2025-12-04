# 🌐 Running in Chrome (Not Cursor Browser)

## The Problem
You're seeing `ERR_SSL_PROTOCOL_ERROR` because Chrome is trying to use HTTPS, but your server only serves HTTP.

## ✅ Solution

### Step 1: Make Sure Servers Are Running

**Terminal 1 - Backend:**
```bash
cd server
npm start
```
Should see: `Server running on port 5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
Should see: `Local: http://localhost:3000`

### Step 2: Open Chrome Manually

1. **Open Google Chrome** (not Cursor's browser)
2. **Type in the address bar:** `http://localhost:3000`
   - ⚠️ **Important:** Make sure it's `http://` NOT `https://`
   - Chrome might auto-complete to `https://` - delete the 's'

### Step 3: If Chrome Still Shows SSL Error

**Option A - Clear Chrome's Cache:**
1. Press `Ctrl + Shift + Delete`
2. Select "Cached images and files"
3. Click "Clear data"
4. Try `http://localhost:3000` again

**Option B - Use Incognito Mode:**
1. Press `Ctrl + Shift + N` (opens incognito)
2. Go to `http://localhost:3000`

**Option C - Clear Site Data:**
1. Click the lock icon in Chrome's address bar
2. Click "Site settings"
3. Click "Clear data"
4. Refresh the page

### Step 4: Verify It's Working

You should see:
- ✅ MemeMash home page with "Create Room" and "Join Room" buttons
- ✅ No SSL errors
- ✅ URL shows `http://localhost:3000` (not https)

## 🔧 Troubleshooting

**If you still see ERR_SSL_PROTOCOL_ERROR:**

1. **Check the URL:** Make sure it's `http://localhost:3000` not `https://localhost:3000`
2. **Check if server is running:** Look at your terminal - do you see "Local: http://localhost:3000"?
3. **Try a different browser:** Test in Firefox or Edge to see if it's Chrome-specific
4. **Check Chrome extensions:** Disable extensions that might force HTTPS
5. **Restart servers:** Stop both servers (Ctrl+C) and restart them

## 🎯 Quick Test

1. Open Chrome
2. Type: `http://127.0.0.1:3000` (alternative to localhost)
3. If that works, Chrome has cached HTTPS for localhost

## 📝 Note

- The app runs on **HTTP** (not HTTPS) for local development
- This is normal and safe for localhost
- Production deployments use HTTPS, but local dev uses HTTP

