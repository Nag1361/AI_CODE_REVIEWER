# 🚀 Quick Start Guide

Get the AI Code Reviewer & Bug Explainer running in 10 minutes!

## ⚡ Quick Setup

### Prerequisites
- Node.js 14+ installed
- OpenAI API key ([Get free $5 credit](https://platform.openai.com/api-keys))

### 1️⃣ Backend Setup (5 minutes)

```bash
# 1. Go to server folder
cd server

# 2. Create .env file with your OpenAI API key
# Windows: Open Notepad and create file "server\.env"
# Mac/Linux: nano .env

# Paste this (replace YOUR_KEY):
OPENAI_API_KEY=sk-YOUR_KEY_HERE
PORT=5000
NODE_ENV=development

# 3. Install dependencies
npm install

# 4. Start backend
npm start
```

✅ Backend running on `http://localhost:5000`

### 2️⃣ Frontend Setup (5 minutes - new terminal)

```bash
# 1. Go to client folder
cd client

# 2. Install dependencies
npm install

# 3. Start frontend
npm start
```

✅ Frontend opens automatically at `http://localhost:3000`

## 📝 Usage

1. **Paste code** into the editor
2. **Select language** from dropdown
3. **Click "Analyze Code"**
4. **View results** - Bugs, Explanation, Fixes, Improved Code

## 🎯 Example Code to Test

```javascript
function findMax(arr) {
  let max = arr[0];
  for(i = 0; i < arr.length; i++) {  // Missing 'let'
    if(arr[i] > max)
      max = arr[i]
  }
  return max
}
```

## ⚠️ Common Issues

| Issue | Fix |
|-------|-----|
| Backend won't start | Check `.env` has valid `OPENAI_API_KEY` |
| Can't connect to backend | Ensure backend running on port 5000 |
| Port already in use | Kill process or use different port |
| Dependencies missing | Run `npm install` in both folders |

## 📚 Detailed Guides

- 📘 Full setup: See **README.md**
- 🔧 Backend only: See **BACKEND_SETUP.md**
- 💻 Frontend only: See **FRONTEND_SETUP.md**

## 🔗 Useful Links

- [OpenAI API Keys](https://platform.openai.com/api-keys)
- [Node.js Download](https://nodejs.org/)
- [Repository Issues](./issues)

## ✨ What's Next?

After setup:
1. Test with sample code
2. Try different programming languages
3. Explore the code (very well commented)
4. Deploy to production (Heroku, Vercel, etc.)

---

**🎉 That's it! Enjoy reviewing code with AI!**

Need help? Check the README.md or detailed setup guides.
