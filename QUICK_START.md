# 🚀 Quick Start Guide

## Prerequisites
- Node.js 16+ installed
- OpenAI API key (from https://platform.openai.com/api-keys)
- npm or yarn

## 📋 Step 1: Verify Backend Configuration

### Check `.env` file
```bash
cat server/.env
```

You should see:
```
OPENAI_API_KEY=sk-...
PORT=5000
NODE_ENV=development
```

### If API key is missing:
```bash
# Edit server/.env
# Add your OpenAI API key:
# OPENAI_API_KEY=sk-your-key-here
```

## 🖥️ Step 2: Start Backend Server

```bash
cd server
npm install
npm run dev
```

### Expected Output:
```
✅ Server running on http://localhost:5000
🌍 Environment: development
🔑 OpenAI API Key: ✅ Configured
📚 Available Endpoints:
  • GET  /health       - Health check
  • POST /analyze      - Analyze code with AI
```

### Verify Backend is Running:
```bash
curl http://localhost:5000/health
```

Response:
```json
{
  "status": "Backend is running",
  "timestamp": "2024-04-16T10:30:00.000Z",
  "environment": "development"
}
```

## ⚛️ Step 3: Start Frontend Server

In a new terminal:

```bash
cd client
npm install
npm start
```

### Expected Output:
```
Compiled successfully!

You can now view the app in your browser at:
  Local:   http://localhost:3000
  Network: http://192.168.1.x:3000
```

The app will automatically open in your browser!

## ✨ Step 4: Use the Application

### 1. **Paste Code**
   - Copy any code snippet to the editor
   - Or use the default example

### 2. **Select Language**
   - Choose from dropdown (JavaScript, Python, Java, etc.)

### 3. **Click "Analyze Code"**
   - Button shows loading spinner
   - Wait for AI analysis (5-15 seconds)

### 4. **View Results**
   - 🐛 Bugs Found
   - 📖 Explanation
   - 🔧 Suggested Fixes
   - ✨ Improved Code (copyable)
   - 📊 Analysis Details

### 5. **Copy Improved Code**
   - Click "Copy" button on Improved Code card
   - "Copied!" feedback appears

## 🐛 Troubleshooting

### Issue: "Cannot connect to backend"
```
❌ Error: Cannot connect to backend. Is it running on port 5000?
```

**Solution:**
1. Check if backend is running: `curl http://localhost:5000/health`
2. If not, start it: `cd server && npm run dev`
3. Ensure port 5000 is not in use: `lsof -i :5000`

### Issue: "OpenAI API key is not configured properly"
```
❌ Error: OpenAI API key is not configured properly
Details: Invalid or expired API key. Check your OPENAI_API_KEY.
```

**Solution:**
1. Check `.env` file: `cat server/.env`
2. Verify key starts with `sk-`
3. Replace with new key from https://platform.openai.com/api-keys
4. Restart backend: `cd server && npm run dev`

### Issue: Rate Limited
```
⏱️ Error: Rate limited. Please wait a moment and try again.
```

**Solution:**
- Wait a few moments and try again
- OpenAI has usage limits per minute
- Check usage at https://platform.openai.com/account/usage/overview

### Issue: Request Timeout
```
❌ Error: Request timeout. The server took too long to respond.
```

**Solution:**
1. Check internet connection
2. OpenAI API might be slow
3. Try analyzing smaller code snippets
4. Restart backend

### Issue: Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>

# Or change port in .env
PORT=5001
```

## 📊 Supported Languages

Analyze code in these languages:
- JavaScript / TypeScript
- Python
- Java
- C / C++ / C#
- Go
- Ruby
- PHP
- Rust
- And many more!

## 🔧 Environment Variables

### Backend (server/.env)
```env
# Required
OPENAI_API_KEY=sk-your-key-here

# Optional
PORT=5000
NODE_ENV=development
CORS_ORIGIN=*
```

### Frontend
The frontend automatically detects the backend URL:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

To change it, set environment variable before running:
```bash
REACT_APP_API_URL=http://api.example.com npm start
```

## 📦 Dependencies

### Backend
- express: Web framework
- cors: Cross-origin requests
- dotenv: Environment variables
- openai: OpenAI API client
- axios: HTTP client

### Frontend
- react: UI library
- axios: HTTP client
- @monaco-editor/react: Code editor
- lucide-react: Icons
- tailwindcss: CSS framework

## ✅ Verification Checklist

- [ ] Node.js 16+ installed
- [ ] OpenAI API key obtained
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Health check returns success
- [ ] Can type code in editor
- [ ] Language selection works
- [ ] Analyze button triggers loading state
- [ ] Results display with animations
- [ ] Improved code is copyable

## 🎯 Example Code to Test

### JavaScript
```javascript
function buggySum(a, b) {
  return a + b + b;  // Bug: adds b twice!
}

const result = buggySum(2, 3);
console.log(result);  // Outputs 8, should be 5
```

### Python
```python
def divide(a, b):
    return a / b  # Bug: no zero check!

result = divide(10, 0)
print(result)
```

### Java
```java
public class Counter {
    private int count = 0;
    
    public void increment() {
        count = count + 1;
    }
    
    public int getCount() {
        return count;  // Bug: no thread safety
    }
}
```

## 📞 Support

If you encounter issues:
1. Check `Troubleshooting` section above
2. View browser console: F12 → Console
3. View backend logs: Terminal where you ran `npm run dev`
4. Check OpenAI status: https://status.openai.com

## 🚀 Next Steps

After everything is working:
1. **Customize**: Modify components in `client/src/components/`
2. **Deploy**: Push to GitHub and deploy to Vercel + Railway
3. **Enhance**: Add features like code history, sharing, etc.
4. **Integrate**: Connect to your own projects

---

**Happy Coding! 🎉**
