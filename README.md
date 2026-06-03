# AI Code Reviewer & Bug Explainer

A full-stack MERN (MongoDB, Express, React, Node.js) application that uses OpenAI's GPT-3.5 Turbo to provide AI-powered code reviews with bug detection, explanations, and suggestions.

## 🚀 Features

- **🐛 Bug Detection**: Automatically identifies bugs and potential issues in your code
- **📝 Code Explanation**: Provides clear, simple explanations of what the code does
- **🔧 Suggested Fixes**: Recommends specific fixes for each bug found
- **✨ Improved Code**: Generates an optimized and corrected version of your code
- **🎨 Modern UI**: Clean dark theme with Monaco Editor for code input
- **⚡ Multiple Languages**: Support for JavaScript, Python, Java, C++, C#, TypeScript, Ruby, PHP
- **📋 Real-time Analysis**: Instant feedback powered by OpenAI

## 📋 Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Monaco Editor** - Advanced code editor
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **OpenAI SDK** - AI integration
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 📂 Project Structure

```
ai-code-reviewer&bug explainer/
├── server/
│   ├── package.json
│   ├── index.js
│   ├── .env.example
│   └── node_modules/
├── client/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css
│   │   └── components/
│   │       ├── Editor.js
│   │       └── Result.js
│   └── node_modules/
└── README.md
```

## 🚀 Quick Start

### Step 1: Clone and Setup

```bash
# Navigate to the project directory
cd ai-code-reviewer*

# You should see both 'server' and 'client' folders
ls -la
```

### Step 2: Backend Setup

```bash
# Navigate to server directory
cd server

# Copy .env.example to .env
cp .env.example .env

# Edit .env and add your OpenAI API key
# On Windows: Edit the .env file with your API key
# OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Install dependencies
npm install

# Start the backend server
npm start
```

The backend will run on `http://localhost:5000`

You should see:
```
🚀 AI Code Reviewer Backend running on http://localhost:5000
📝 POST /analyze - Analyze code
💚 GET /health - Health check
```

### Step 3: Frontend Setup (in a new terminal)

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## 🔑 Environment Variables

### Backend (.env file)

Create a `.env` file in the `server/` directory with:

```
# OpenAI API Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

**To get your OpenAI API Key:**
1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Go to API Keys section
4. Create a new API key
5. Copy and paste it in your `.env` file

## 💻 Usage

1. **Enter Code**: Copy or type your code in the Monaco Editor
2. **Select Language**: Choose the programming language from the dropdown
3. **Click Analyze**: Press the "Analyze Code" button
4. **View Results**: See bug detection, explanation, fixes, and improved code

## 📝 API Documentation

### Health Check Endpoint
```
GET /health
```
Returns server status

### Code Analysis Endpoint
```
POST /analyze
```

**Request:**
```json
{
  "code": "your code here",
  "language": "javascript"
}
```

**Response:**
```json
{
  "success": true,
  "bugs": "... bug details ...",
  "explanation": "... code explanation ...",
  "fixes": "... suggested fixes ...",
  "improvedCode": "... improved code ..."
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "details": "Additional details"
}
```

## 🎨 Supported Languages

- JavaScript
- Python
- Java
- C++
- C#
- TypeScript
- Ruby
- PHP

## 🔧 Development

### Running in Development Mode

**Backend with auto-reload:**
```bash
cd server
npm run dev  # Uses nodemon
```

**Frontend with hot reload:**
```bash
cd client
npm start   # Built-in hot reload
```

### Building for Production

**Frontend:**
```bash
cd client
npm run build
# Creates optimized build in client/build/
```

## ⚠️ Troubleshooting

### Issue: "Cannot connect to backend"
- **Solution**: Make sure backend is running on port 5000
  ```bash
  cd server
  npm start
  ```

### Issue: "OPENAI_API_KEY is not configured properly"
- **Solution**: Check your `.env` file in server folder has valid API key
  ```bash
  cd server
  cat .env  # Verify API key is there
  ```

### Issue: "Module not found"
- **Solution**: Make sure all dependencies are installed
  ```bash
  npm install
  ```

### Issue: Port already in use
- **Backend (port 5000)**: Kill existing process or change PORT in .env
  ```bash
  # On Windows
  netstat -ano | findstr :5000
  taskkill /PID [PID] /F
  ```
- **Frontend (port 3000)**: Kill existing process
  ```bash
  # On Windows
  netstat -ano | findstr :3000
  taskkill /PID [PID] /F
  ```

### Issue: OpenAI rate limit
- **Solution**: Wait a few moments and try again. Consider upgrading your OpenAI plan.

## 📊 Performance Tips

1. **Code Limits**: Maximum 2000 tokens per request
2. **Language Support**: Ensure language selection matches your code
3. **API Key**: Use a dedicated API key with appropriate rate limits

## 🔐 Security Notes

- Never commit `.env` file to version control
- Keep your OpenAI API key private
- Consider rate limiting in production
- Validate all inputs on both frontend and backend

## 🚀 Deployment

### Deploy Backend (Heroku example)
```bash
cd server
heroku login
heroku create your-app-name
git push heroku main
```

### Deploy Frontend (Vercel example)
```bash
cd client
npm run build
vercel
```

## 📚 Code Quality

- ✅ Clean, modular code structure
- ✅ Comprehensive error handling
- ✅ Well-commented functions
- ✅ Responsive design
- ✅ Production-ready architecture

## 🐛 Bug Reports

Found a bug? Please check:
1. Backend is running with correct API key
2. Internet connection is stable
3. Code syntax is valid for selected language
4. OpenAI API quota is available

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📞 Support

For help or questions:
1. Check the Troubleshooting section
2. Review OpenAI documentation
3. Check React and Node.js documentation

## 🎯 Future Enhancements

- [ ] Save analysis history
- [ ] Batch code analysis
- [ ] Code formatting options
- [ ] Performance profiling
- [ ] Custom instruction prompts
- [ ] User authentication
- [ ] Database integration
- [ ] Advanced caching

---

**Happy Coding! 🎉**

Built with ❤️ using React, Node.js, and OpenAI
