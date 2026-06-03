# Backend Setup Guide

## Prerequisites

- Node.js 14+ installed ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Step-by-Step Backend Setup

### 1. Navigate to Backend Directory

```bash
cd server
```

### 2. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
# Copy the example file
cp .env.example .env

# Edit the .env file and add your OpenAI API key
# On Windows, you can edit it with:
notepad .env
```

Your `.env` file should look like:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
PORT=5000
NODE_ENV=development
```

**To get your OpenAI API Key:**
1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Click "Create new secret key"
3. Copy the key (it will only be shown once!)
4. Paste it in your `.env` file

### 3. Install Dependencies

```bash
npm install
```

This will install:
- express - Web framework
- cors - Cross-origin requests
- dotenv - Environment configuration
- openai - OpenAI API client
- axios - HTTP client

### 4. Start the Backend Server

```bash
npm start
```

You should see:
```
🚀 AI Code Reviewer Backend running on http://localhost:5000
📝 POST /analyze - Analyze code
💚 GET /health - Health check
```

### 5. Test the Backend

Open a new terminal and test the health endpoint:

```bash
# On Windows (PowerShell)
Invoke-WebRequest http://localhost:5000/health | ConvertTo-Json

# Or using curl (Git Bash)
curl http://localhost:5000/health
```

## Development Mode

For development with auto-restart on file changes:

```bash
npm run dev
```

This requires `nodemon` to be installed (already in devDependencies).

## API Endpoints

### Health Check
```
GET http://localhost:5000/health
```

### Analyze Code
```
POST http://localhost:5000/analyze
Content-Type: application/json

{
  "code": "function add(a, b) { return a + b; }",
  "language": "javascript"
}
```

Example response:
```json
{
  "success": true,
  "bugs": "No bugs detected",
  "explanation": "This is a simple function that...",
  "fixes": "N/A - Code is correct",
  "improvedCode": "function add(a, b) {\n  // Returns sum of two numbers\n  return a + b;\n}"
}
```

## Troubleshooting

### "Module not found"
```bash
npm install
```

### "OPENAI_API_KEY is not configured properly"
- Check that `.env` file exists in server directory
- Verify API key is correctly pasted (starts with `sk-`)
- Restart the server after updating `.env`

### "Port 5000 already in use"

On Windows:
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID [PID] /F
```

On Mac/Linux:
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9
```

Or change PORT in `.env`:
```
PORT=5001
```

### "OpenAI API rate limit exceeded"
- Wait a few moments and try again
- Check your OpenAI account for rate limits
- Consider upgrading your OpenAI plan

## File Structure

```
server/
├── index.js           # Main server file
├── package.json       # Dependencies and scripts
├── .env              # Environment variables (NOT in git)
├── .env.example      # Example environment variables
└── node_modules/     # Installed packages
```

## Key Functions in index.js

### `parseAnalysis(text)`
Parses OpenAI response into structured format with:
- bugs
- explanation
- fixes
- improvedCode

### `POST /analyze`
Main endpoint that:
1. Validates input (code and language)
2. Creates a structured prompt
3. Calls OpenAI API
4. Parses and returns results

## Production Deployment

### For Heroku:
```bash
# Install Heroku CLI
# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variable
heroku config:set OPENAI_API_KEY=sk-xxxxxx

# Deploy
git push heroku main
```

### For Azure:
```bash
# Azure CLI needed
az appservice web config appsettings update --name your-app --resource-group your-group --settings OPENAI_API_KEY=sk-xxxxxx
```

## Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| OPENAI_API_KEY | Your OpenAI API credentials | sk-... |
| PORT | Server port | 5000 |
| NODE_ENV | Environment mode | development/production |

## Next Steps

1. ✅ Backend is running
2. ⬜ Setup frontend (see FRONTEND_SETUP.md)
3. ⬜ Test the full application
4. ⬜ Deploy to production

For more help, check [OpenAI Documentation](https://platform.openai.com/docs/).
