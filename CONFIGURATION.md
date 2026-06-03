# Configuration & Customization Guide

Learn how to customize and configure the AI Code Reviewer application.

## 🔧 Environment Variables

### Backend Configuration (.env)

Create `server/.env` with these settings:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-key-here           # Required: Your OpenAI API key

# Server Configuration
PORT=5000                                  # Server port (default: 5000)
NODE_ENV=development                       # Environment (development/production)

# Optional: Custom settings
OPENAI_MODEL=gpt-3.5-turbo                # AI model to use
MAX_TOKENS=2000                            # Max response tokens
TEMPERATURE=0.7                            # AI creativity (0-1)
```

### Frontend Configuration (.env)

Create `client/.env` with these settings:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000   # Backend API URL

# Optional: Analytics, etc.
REACT_APP_ENV=development                  # App environment
```

---

## ⚙️ Advanced Configuration

### Change AI Model

In `server/index.js`, modify the model:

```javascript
const response = await openai.chat.completions.create({
  model: 'gpt-4',  // Use GPT-4 instead of GPT-3.5
  // ... rest of config
});
```

**Available Models:**
- `gpt-3.5-turbo` - Fastest, cheapest (default)
- `gpt-4` - More powerful, more expensive
- `gpt-4-turbo` - Even more powerful

### Adjust Response Length

Change `max_tokens` in `server/index.js`:

```javascript
const response = await openai.chat.completions.create({
  max_tokens: 1000,  // Shorter responses
  // or
  max_tokens: 3000,  // Longer responses
});
```

### Modify AI Creativity

Change `temperature` in `server/index.js`:

```javascript
const response = await openai.chat.completions.create({
  temperature: 0.3,  // More focused (0.0)
  // or
  temperature: 0.9,  // More creative (1.0)
});
```

---

## 🎨 Styling Customization

### Change Color Scheme

Edit `client/tailwind.config.js`:

```javascript
theme: {
  colors: {
    primary: '#3b82f6',      // Blue
    secondary: '#8b5cf6',    // Purple
    danger: '#ef4444',       // Red
    success: '#10b981',      // Green
    warning: '#f59e0b',      // Amber
  }
}
```

### Change Dark Theme

Edit `client/src/index.css`:

```css
:root {
  --dark-900: #0a0e27;      /* Background */
  --dark-800: #111827;      /* Panels */
  --dark-700: #1f2937;      /* Borders */
}
```

### Customize Editor Theme

In `client/src/components/Editor.js`:

```javascript
<Editor
  theme="vs-light"  // Try: vs-light, hc-black
/>
```

### Adjust Font Sizes

Edit `client/src/components/Editor.js`:

```javascript
options={{
  fontSize: 16,  // Increase from 14
  fontFamily: "'Fira Code', monospace",
}}
```

---

## 🌐 Server Configuration

### Change Server Port

Option 1: Update `.env`
```
PORT=3000
```

Option 2: Pass as environment variable
```bash
PORT=3000 npm start
```

### Enable CORS for Specific Domains

Edit `server/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://myapp.com',
    'https://app.myapp.com'
  ],
  credentials: true
}));
```

### Add Rate Limiting

Install package:
```bash
npm install express-rate-limit
```

Add to `server/index.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100                    // 100 requests
});

app.use(limiter);
```

---

## 📝 Customize Analysis Prompt

Edit the prompt in `server/index.js` to change how AI analyzes code:

### Current Prompt:
```javascript
const prompt = `You are an expert code reviewer and debugger. Analyze the following ${language} code and provide:

1. **Bugs Found**: List any bugs...
2. **Explanation**: Simple explanation...
3. **Fixes**: Suggest specific fixes...
4. **Improved Code**: Provide a corrected version...`;
```

### Example: Add Performance Analysis
```javascript
const prompt = `You are an expert code reviewer. Analyze this ${language} code:

1. **Security Issues**: Find vulnerabilities
2. **Performance**: Identify bottlenecks
3. **Code Quality**: Check for best practices
4. **Testing**: Suggest test cases
5. **Improved Code**: Provide optimized version

Code:
\`\`\`${language}
${code}
\`\`\``;
```

---

## 🗣️ Change Result Parsing

Customize how analysis results are parsed in `server/index.js`:

### Current Parser:
Looks for `**Section Name**:` markers

### Custom Parser Example:
```javascript
function parseAnalysis(text) {
  // Parse by different markers
  const sections = text.split('---');
  return {
    security: sections[0],
    performance: sections[1],
    quality: sections[2],
    improved: sections[3]
  };
}
```

---

## 📱 Responsive Design

### Adjust Breakpoints

Edit `client/tailwind.config.js`:

```javascript
screens: {
  'sm': '640px',   // Tablets
  'md': '768px',   // Desktops
  'lg': '1024px',  // Large screens
  'xl': '1280px',  // Extra large
}
```

### Change Editor Height

In `client/src/components/Editor.js`:

```javascript
<div className="h-96 md:h-[500px] lg:h-[600px]">
  {/* Change these values */}
</div>
```

---

## 🔐 Security Settings

### Disable CORS (Development Only)
```javascript
app.use(cors());  // Allow all origins
```

### Add API Key Authentication

Create middleware in `server/index.js`:

```javascript
const API_KEY = process.env.API_KEY;

app.use((req, res, next) => {
  const key = req.headers['x-api-key'];
  if (key !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
});
```

### Enable HTTPS

In production:
```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('server.key'),
  cert: fs.readFileSync('server.crt')
};

https.createServer(options, app).listen(443);
```

---

## 📊 Add Logging

### Install Winston Logger
```bash
npm install winston
```

### Add Logging to Backend

In `server/index.js`:

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Log requests
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`);
  next();
});
```

---

## 🗄️ Add Database

### MongoDB Integration

Install package:
```bash
npm install mongoose
```

In `server/index.js`:

```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Save analysis results
const analysisSchema = new mongoose.Schema({
  code: String,
  language: String,
  result: Object,
  createdAt: { type: Date, default: Date.now }
});

const Analysis = mongoose.model('Analysis', analysisSchema);
```

---

## 🚀 Performance Optimization

### Enable Caching

Use Redis for response caching:

```bash
npm install redis
```

```javascript
const redis = require('redis');
const client = redis.createClient();

app.post('/analyze', async (req, res) => {
  const cacheKey = `${req.body.language}:${req.body.code}`;
  
  // Check cache
  const cached = await client.get(cacheKey);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  // Process and cache
  const result = await analyzeWithOpenAI(req.body);
  await client.setEx(cacheKey, 3600, JSON.stringify(result));
  
  res.json(result);
});
```

### Minify Bundle

```bash
npm run build
```

### Use CDN for Frontend

Deploy `client/build` to Netlify, Vercel, or AWS CloudFront.

---

## 🔄 Update Dependencies

### Check for Updates
```bash
npm outdated
```

### Update Specific Package
```bash
npm update package-name
```

### Update All Packages
```bash
npm update
```

### Update to Latest Major Version
```bash
npm install package-name@latest
```

---

## 📋 Configuration Examples

### Example 1: Production Setup

**server/.env:**
```
OPENAI_API_KEY=sk-prod-key
PORT=5000
NODE_ENV=production
OPENAI_MODEL=gpt-4
```

**client/.env:**
```
REACT_APP_API_URL=https://api.myapp.com
REACT_APP_ENV=production
```

### Example 2: Development Setup

**server/.env:**
```
OPENAI_API_KEY=sk-dev-key
PORT=5000
NODE_ENV=development
TEMPERATURE=0.9
```

**client/.env:**
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

### Example 3: Team Collaboration

**server/.env:**
```
OPENAI_API_KEY=sk-shared-key
PORT=5000
DATABASE_URL=mongodb+srv://...
LOG_LEVEL=info
```

---

## 🐛 Debugging

### Enable Debug Logging

Set environment variable:
```bash
DEBUG=* npm start
```

### Check API Calls

Open browser DevTools:
- Network tab → Look for `/analyze` requests
- Click request → View payload and response

### Test Endpoints

Use Postman or curl:
```bash
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{"code":"let x=5;","language":"javascript"}'
```

---

## ✅ Configuration Checklist

- [ ] Set OpenAI API key
- [ ] Configure server port (if needed)
- [ ] Set API URL in frontend
- [ ] Test health endpoint
- [ ] Test analyze endpoint
- [ ] Check CORS settings
- [ ] Verify error handling
- [ ] Review security settings
- [ ] Set up logging (production)
- [ ] Configure deployment

---

**Happy Configuring! 🎉**

For more help, check the main README.md or specific setup guides.
