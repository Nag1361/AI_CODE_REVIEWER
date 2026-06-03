# API Documentation

Complete documentation for AI Code Reviewer & Bug Explainer API

## Base URL

```
http://localhost:5000
```

For production, replace with your deployed URL.

## Authentication

Currently no authentication required. For production deployment, consider adding:
- API key authentication
- JWT tokens
- Rate limiting per user

## Endpoints

### 1. Health Check

Check if the backend server is running

```http
GET /health
```

**Response:**
```json
{
  "status": "Backend is running"
}
```

**Status Code:** 200

---

### 2. Analyze Code ⭐

Analyze code using OpenAI and get comprehensive feedback

```http
POST /analyze
Content-Type: application/json
```

**Request Body:**
```json
{
  "code": "function add(a, b) {\n  return a + b;\n}",
  "language": "javascript"
}
```

**Request Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| code | string | Yes | The code to analyze |
| language | string | Yes | Programming language (see supported languages below) |

**Supported Languages:**
- javascript
- python
- java
- cpp
- csharp
- typescript
- ruby
- php
- And more supported by Monaco Editor

**Response (Success):**
```json
{
  "success": true,
  "bugs": "• Missing null/undefined check for array at line 3\n• Potential division by zero error",
  "explanation": "This function attempts to find the maximum value in an array. However, it assumes the array is not empty and doesn't handle edge cases.",
  "fixes": "1. Add array length check at the beginning\n2. Handle case when array is null or undefined\n3. Use Math.max() for cleaner code",
  "improvedCode": "function findMax(arr) {\n  if (!arr || arr.length === 0) {\n    throw new Error('Array cannot be empty');\n  }\n  return Math.max(...arr);\n}"
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| success | boolean | Always true for successful analysis |
| bugs | string | Identified bugs and issues |
| explanation | string | Simple explanation of what code does |
| fixes | string | Suggested fixes for identified issues |
| improvedCode | string | Optimized and corrected code |

**Response (Error):**
```json
{
  "error": "Code and language are required"
}
```

**Status Codes:**

| Code | Description |
|------|-------------|
| 200 | Successful analysis |
| 400 | Invalid request (missing code or language) |
| 429 | Rate limit exceeded (try again later) |
| 500 | Server error |

---

## Response Examples

### Example 1: Bug Detection

**Request:**
```bash
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function divide(a, b) { return a / b; }",
    "language": "javascript"
  }'
```

**Response:**
```json
{
  "success": true,
  "bugs": "Division by zero error when b is 0",
  "explanation": "This function divides two numbers without checking if the divisor is zero",
  "fixes": "Add a check for b !== 0 before division",
  "improvedCode": "function divide(a, b) {\n  if (b === 0) {\n    throw new Error('Cannot divide by zero');\n  }\n  return a / b;\n}"
}
```

### Example 2: Python Code

**Request:**
```bash
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "def process_list(items):\n    for i in range(len(items)):\n        items[i] = items[i] * 2",
    "language": "python"
  }'
```

**Response:**
```json
{
  "success": true,
  "bugs": "Modifying list while iterating could cause issues",
  "explanation": "Function doubles each item in a list by iterating with index",
  "fixes": "Use list comprehension or map() for cleaner code",
  "improvedCode": "def process_list(items):\n    return [item * 2 for item in items]"
}
```

### Example 3: Error - Missing Language

**Request:**
```bash
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "console.log(\"hello\");"
  }'
```

**Response (400):**
```json
{
  "error": "Code and language are required"
}
```

---

## Error Handling

### Common Errors

#### 1. Missing Required Parameters
```json
{
  "error": "Code and language are required"
}
```

#### 2. Empty Code
```json
{
  "error": "Code cannot be empty"
}
```

#### 3. API Key Not Configured
```json
{
  "error": "OpenAI API key is not configured properly"
}
```

#### 4. Rate Limit Exceeded
```json
{
  "error": "Rate limit exceeded. Please try again later."
}
```

#### 5. Server Error
```json
{
  "error": "Error analyzing code. Please try again later.",
  "details": "Additional error message"
}
```

---

## Rate Limiting

Current limits (can be configured):
- **No strict rate limit** in development
- **Recommended for production:**
  - 10 requests per minute per IP
  - 1000 requests per day per API key

---

## Code Examples

### Using cURL

```bash
# Health check
curl http://localhost:5000/health

# Analyze JavaScript
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code": "let x = 5;\nconsole.log(x);",
    "language": "javascript"
  }'
```

### Using Python

```python
import requests

url = "http://localhost:5000/analyze"
data = {
    "code": "def greet(name):\n    print(f'Hello {name}')",
    "language": "python"
}

response = requests.post(url, json=data)
result = response.json()

print("Bugs:", result['bugs'])
print("Explanation:", result['explanation'])
print("Improved Code:", result['improvedCode'])
```

### Using JavaScript

```javascript
const analyzeCode = async () => {
  const response = await fetch('http://localhost:5000/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      code: 'function add(a, b) { return a + b; }',
      language: 'javascript'
    })
  });
  
  const data = await response.json();
  console.log(data);
};
```

### Using Axios (JavaScript/Node.js)

```javascript
const axios = require('axios');

const analyzeCode = async (code, language) => {
  try {
    const response = await axios.post('http://localhost:5000/analyze', {
      code: code,
      language: language
    });
    
    console.log(response.data);
  } catch (error) {
    console.error('Error:', error.response.data);
  }
};

analyzeCode('const x = 5;', 'javascript');
```

---

## Performance

- **Average response time:** 2-5 seconds
- **Timeout:** 30 seconds
- **Maximum code length:** ~2000 tokens
- **Token count:** ~4 tokens per word

---

## CORS Settings

The API allows requests from:
- `http://localhost:3000` (development)
- `http://localhost:5000` (same domain)

For production, update CORS in `server/index.js`:
```javascript
app.use(cors({
  origin: ['https://yourdomain.com', 'https://app.yourdomain.com']
}));
```

---

## Best Practices

### Request Format
- Always set `Content-Type: application/json`
- Keep code under 2000 tokens for faster responses
- Use correct language identifier

### Error Handling
```javascript
try {
  const response = await fetch('/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, language })
  });
  
  if (!response.ok) {
    const error = await response.json();
    console.error('Analysis failed:', error.error);
    return;
  }
  
  const result = await response.json();
  console.log('Analysis:', result);
} catch (error) {
  console.error('Network error:', error);
}
```

### Retry Logic
```javascript
const retryAnalyze = async (code, language, maxRetries = 3) => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fetch('/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, language })
      });
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
};
```

---

## WebSocket Support (Future)

Future versions may support WebSocket for real-time analysis:
```javascript
const ws = new WebSocket('ws://localhost:5000');
ws.send(JSON.stringify({ code, language }));
ws.onmessage = (event) => {
  console.log(JSON.parse(event.data));
};
```

---

## Testing

### Postman Collection

Import this into Postman:

```json
{
  "info": {
    "name": "AI Code Reviewer",
    "version": "1.0.0"
  },
  "item": [
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "http://localhost:5000/health"
      }
    },
    {
      "name": "Analyze JavaScript",
      "request": {
        "method": "POST",
        "url": "http://localhost:5000/analyze",
        "body": {
          "mode": "raw",
          "raw": "{\"code\": \"function add(a,b){return a+b;}\", \"language\": \"javascript\"}"
        }
      }
    }
  ]
}
```

---

## Versioning

Current API Version: **v1.0**

Future versions may introduce:
- v2.0 - WebSocket support
- v3.0 - WebHooks
- v4.0 - Batch processing

---

## Support

- For bugs: Check error response message
- For rate limits: Wait and retry
- For API key issues: Verify OpenAI account
- For feature requests: Contact support

---

**Last Updated:** 2024
**API Status:** ✅ Production Ready
