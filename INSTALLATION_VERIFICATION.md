# Installation & Verification Guide

Complete walkthrough with verification steps to ensure everything is working correctly.

---

## 🔍 Pre-Installation Verification

### Check Node.js Installation

```bash
node --version    # Should be v14 or higher
npm --version     # Should be v6 or higher
```

If commands not found:
- Download and install from [nodejs.org](https://nodejs.org/)

---

## 🛠️ Step 1: Backend Setup & Verification

### 1.1 Navigate to Server Directory
```bash
cd server
```

### 1.2 Create .env File

**Windows (Command Prompt):**
```cmd
copy .env.example .env
notepad .env
```

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
notepad .env
```

**Mac/Linux:**
```bash
cp .env.example .env
nano .env  # or vim .env
```

### 1.3 Add OpenAI API Key

Edit `.env` and replace:
```
OPENAI_API_KEY=sk-your-api-key-here
```

**Get a free API key:**
1. Visit [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Sign up/login to your account
3. Click "Create new secret key"
4. Copy the key (displayed once only!)
5. Paste in `.env`

### 1.4 Verify .env File

Check file exists and contains API key:

**Windows:**
```cmd
type .env
```

**Mac/Linux:**
```bash
cat .env
```

Should output:
```
OPENAI_API_KEY=sk-xxxxxxxxxxxxx
PORT=5000
NODE_ENV=development
```

✅ **Verification 1 Passed:** `.env` file created with API key

### 1.5 Install Dependencies

```bash
npm install
```

Expected output should end with:
```
added XXX packages
```

✅ **Verification 2 Passed:** Dependencies installed

### 1.6 Verify Installation

Check key packages are installed:

**Windows:**
```cmd
npm ls express cors dotenv openai
```

**Mac/Linux:**
```bash
npm ls express cors dotenv openai
```

Should show versions like:
```
├── express@4.18.2
├── cors@2.8.5
├── dotenv@16.3.1
└── openai@4.20.0
```

✅ **Verification 3 Passed:** Key packages installed

### 1.7 Start Backend Server

```bash
npm start
```

Expected output:
```
🚀 AI Code Reviewer Backend running on http://localhost:5000
📝 POST /analyze - Analyze code
💚 GET /health - Health check
```

✅ **Verification 4 Passed:** Backend running successfully

### 1.8 Test Health Endpoint (New Terminal)

**Windows (PowerShell):**
```powershell
Invoke-WebRequest http://localhost:5000/health -UseBasicParsing
```

**Windows (Command Prompt with curl):**
```cmd
curl http://localhost:5000/health
```

**Mac/Linux:**
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{"status":"Backend is running"}
```

✅ **Verification 5 Passed:** Backend responding to requests

---

## 💻 Step 2: Frontend Setup & Verification

### 2.1 Open New Terminal (Keep Backend Running)

**Keep the backend terminal open!** Open a NEW terminal/tab.

### 2.2 Navigate to Client Directory

```bash
cd client
```

### 2.3 Install Dependencies

```bash
npm install
```

Expected output should end with:
```
added XXX packages
```

This may take 2-5 minutes.

✅ **Verification 6 Passed:** Frontend dependencies installed

### 2.4 Verify Installation

Check key packages:

```bash
npm ls react react-dom @monaco-editor/react axios
```

Should show versions like:
```
├── react@18.2.0
├── react-dom@18.2.0
├── @monaco-editor/react@4.5.0
└── axios@1.6.2
```

✅ **Verification 7 Passed:** Frontend packages installed

### 2.5 Start Frontend Server

```bash
npm start
```

Expected output:
```
Compiled successfully!

You can now view ai-code-reviewer-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Browser should automatically open to http://localhost:3000

✅ **Verification 8 Passed:** Frontend running successfully

---

## ✅ Step 3: Full Application Verification

### 3.1 Visual Verification

When frontend loads, you should see:
- [ ] Dark theme background
- [ ] "AI Code Reviewer" title with icon
- [ ] Code editor with sample code
- [ ] Language selector (dropdown showing "JavaScript")
- [ ] "Analyze Code" button
- [ ] Footer with features and tech stack

✅ **Verification 9 Passed:** Frontend UI loads correctly

### 3.2 Test Code Analysis

1. **Clear Default Code:**
   - Select all code in editor (Ctrl+A)
   - Delete

2. **Enter Test Code:**
```javascript
function divide(a, b) {
  return a / b;
}
```

3. **Click "Analyze Code"**

4. **Expected Results:**
   - Loading spinner appears
   - After 2-5 seconds, results display
   - See sections:
     - Bugs Found
     - Explanation
     - Suggested Fixes
     - Improved Code
     - Copy button on improved code

✅ **Verification 10 Passed:** Code analysis works

### 3.3 Test Copy Functionality

1. Click "Copy" button on Improved Code section
2. Button should show "Copied!" confirmation
3. Paste somewhere to verify code was copied

✅ **Verification 11 Passed:** Copy functionality works

### 3.4 Test Language Selection

1. Change language dropdown to "Python"
2. Enter Python code:
```python
def greet():
    print("Hello")

greet( )  # Extra space - potential bug
```

3. Click "Analyze Code"
4. Verify results are shown for Python

✅ **Verification 12 Passed:** Language selection works

### 3.5 Test Error Handling

1. Paste this code:
```javascript
// Empty or minimal code
```

2. Click "Analyze Code"
3. Wait for API response
4. Should see results or informative message

✅ **Verification 13 Passed:** Error handling works

---

## 🔧 Troubleshooting Verification

### Backend Issues

**Q: Port 5000 already in use**
```bash
# Find what's using port 5000
# Windows
netstat -ano | findstr :5000
# Mac/Linux
lsof -i :5000

# Kill the process and restart
```

**Q: "OpenAI API key not configured"**
- Check `.env` file exists in `server` folder
- Check API key starts with `sk-`
- Verify no extra spaces in `.env`
- Restart backend: `npm start`

**Q: Module not found**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
npm start
```

### Frontend Issues

**Q: Port 3000 already in use**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux
lsof -i :3000
kill -9 [PID]
```

**Q: "Cannot connect to backend"**
- Verify backend running on port 5000
- Check backend terminal for errors
- Browser DevTools → Network tab
- Verify `.env` in server has API key
- Restart both servers

**Q: Monaco Editor not showing**
- Hard refresh: Ctrl+Shift+Del (or Cmd+Shift+Del on Mac)
- Clear browser cache
- Restart `npm start`

**Q: Button not responding**
- Check browser console for errors (F12)
- Verify backend is running
- Check network requests in DevTools

---

## 📊 Complete Verification Checklist

### Before Starting
- [ ] Node.js v14+ installed
- [ ] npm installed
- [ ] OpenAI API key obtained

### Backend Setup
- [ ] Server folder accessible
- [ ] `.env` file created
- [ ] API key added to `.env`
- [ ] `npm install` completed
- [ ] `npm start` runs without errors
- [ ] Health endpoint responds (http://localhost:5000/health)

### Frontend Setup
- [ ] Client folder accessible
- [ ] `npm install` completed
- [ ] `npm start` runs without errors
- [ ] App opens at http://localhost:3000

### Full Application
- [ ] UI loads with correct styling
- [ ] Can enter code in editor
- [ ] Can select different languages
- [ ] Can click "Analyze Code" button
- [ ] Loading spinner shows during analysis
- [ ] Results display after 2-5 seconds
- [ ] Can copy improved code
- [ ] No errors in browser console
- [ ] No errors in terminal

### Advanced Tests
- [ ] Works with JavaScript code
- [ ] Works with Python code
- [ ] Works with Java code
- [ ] Error messages display properly
- [ ] Can analyze multiple times
- [ ] Performance is acceptable

---

## 🚀 System Requirements

### Minimum
- CPU: 1 GHz
- RAM: 4 GB
- Storage: 1 GB free
- Internet: Broadband required

### Recommended
- CPU: 2+ GHz
- RAM: 8 GB+
- Storage: 2 GB free
- Internet: High-speed recommended

---

## 🌐 Network Requirements

### Required Ports
- `3000` - Frontend (React dev server)
- `5000` - Backend (Express server)

### Required Connectivity
- OpenAI API (api.openai.com)
- npm registry (registry.npmjs.org) - for installation only

### Firewall
If behind corporate firewall:
- Allow outbound to api.openai.com:443
- Allow localhost:3000 and :5000

---

## 📝 Verification Test Cases

### Test Case 1: Basic Analysis
**Input:** Simple function with bug
**Expected:** Recognizes bug, suggests fix

### Test Case 2: No Bugs
**Input:** Well-written code
**Expected:** "No bugs found" or similar

### Test Case 3: Multiple Languages
**Input:** Same bug in different languages
**Expected:** Analyzes each correctly

### Test Case 4: Edge Cases
**Input:** Empty code, whitespace only
**Expected:** Handles gracefully with error message

### Test Case 5: Large Code
**Input:** 1000+ lines of code
**Expected:** Processes but may take longer

---

## ✨ Final Verification

### All Tests Passed? 🎉

You should now have:
- ✅ Backend running on port 5000
- ✅ Frontend running on port 3000
- ✅ Full code analysis working
- ✅ UI responsive and interactive
- ✅ Results displaying correctly
- ✅ Copy functionality working

### Next Steps:
1. Explore the code (all well-commented)
2. Try different programming languages
3. Test with various code samples
4. Read CONFIGURATION.md for customization
5. Deploy to production when ready

---

## 📞 If Verification Fails

1. **Check error messages carefully** - they usually indicate the issue
2. **Review relevant setup guide:**
   - Backend issues → BACKEND_SETUP.md
   - Frontend issues → FRONTEND_SETUP.md
3. **Check troubleshooting sections** in setup guides
4. **Verify all prerequisites** are installed
5. **Try reinstalling** dependencies if needed
6. **Check official documentation:**
   - Express: expressjs.com
   - React: react.dev
   - OpenAI: platform.openai.com/docs

---

## 🎯 Verification Time Estimates

- Pre-installation checks: 2 minutes
- Backend setup: 5-10 minutes
- Frontend setup: 5-15 minutes
- Full verification: 5-10 minutes

**Total: 20-45 minutes depending on internet speed**

---

**Congratulations! You're all set up! 🚀**

Start analyzing code with AI now at http://localhost:3000

For more help, see:
- README.md - Features & overview
- QUICKSTART.md - Fast setup
- BACKEND_SETUP.md - Backend details
- FRONTEND_SETUP.md - Frontend details
- CONFIGURATION.md - Advanced customization
