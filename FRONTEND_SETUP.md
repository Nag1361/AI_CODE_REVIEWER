# Frontend Setup Guide

## Prerequisites

- Node.js 14+ installed ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- Backend server running on http://localhost:5000

## Step-by-Step Frontend Setup

### 1. Navigate to Frontend Directory

```bash
cd client
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- react - UI library
- @monaco-editor/react - Advanced code editor
- tailwindcss - CSS framework
- axios - HTTP client
- lucide-react - Icon library
- react-scripts - React development tools

The installation may take 2-5 minutes depending on internet speed.

### 3. Start the Development Server

```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

You should see:
```
Compiled successfully!

You can now view ai-code-reviewer-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

## Configuration

### Backend API URL

The frontend looks for the backend at `http://localhost:5000` by default.

If your backend is running on a different URL, create a `.env` file in the `client` directory:

```
REACT_APP_API_URL=http://localhost:5000
```

Or for production:
```
REACT_APP_API_URL=https://your-backend-url.com
```

## File Structure

```
client/
├── public/
│   └── index.html           # Main HTML file
├── src/
│   ├── App.js               # Main app component
│   ├── index.js             # App entry point
│   ├── index.css            # Global styles
│   ├── components/
│   │   ├── Editor.js        # Code editor component
│   │   └── Result.js        # Results display component
│   └── node_modules/        # Installed packages
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── .env                     # Environment variables (optional)
```

## Component Overview

### App.js
Main component that:
- Manages state (code, language, results)
- Handles API calls to backend
- Orchestrates other components
- Handles errors and loading states

### Editor.js (components/Editor.js)
Code editor component with:
- Monaco Editor for code input
- Language selector dropdown
- Analyze button
- Clear button
- Character count

### Result.js (components/Result.js)
Results display component showing:
- Bugs Found
- Explanation
- Suggested Fixes
- Improved Code
- Copy-to-clipboard functionality

## Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode with hot reload.

### Production Build
```bash
npm run build
```
Builds the app for production in the `build` folder.

### Testing
```bash
npm test
```
Runs the test suite in interactive mode.

### Eject
```bash
npm run eject
```
⚠️ Warning: This is a one-way operation. Once you eject, you can't go back!

## Styling System

### Tailwind CSS
The app uses Tailwind CSS for styling with a custom dark theme.

Key color variables:
- `dark-50` to `dark-900` - Dark theme colors
- `blue-500`, `red-500`, etc. - Accent colors

See `tailwind.config.js` for full configuration.

### Custom CSS
Global styles in `src/index.css` include:
- Custom scrollbar styling
- Monaco Editor integration
- Animations (spin, fade-in)

## Troubleshooting

### "Backend not responding"
Error message: "Cannot connect to backend. Is it running on port 5000?"

**Solution:**
1. Make sure backend server is running
   ```bash
   cd server
   npm start
   ```
2. Check backend is on correct port (should be 5000)
3. Backend `.env` file has valid OPENAI_API_KEY

### "Port 3000 already in use"

On Windows:
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID [PID] /F
```

On Mac/Linux:
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9
```

Or use different port:
```bash
PORT=3001 npm start
```

### "Dependencies not found"
```bash
npm install
```

### "Build fails"
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### "Monaco Editor not loading"
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Restart development server

## Testing the Application

1. **Start both servers:**
   ```bash
   # Terminal 1 - Backend
   cd server
   npm start

   # Terminal 2 - Frontend
   cd client
   npm start
   ```

2. **Open browser:** http://localhost:3000

3. **Test with sample code:**
   ```javascript
   function divide(a, b) {
     return a / b;  // Could cause division by zero!
   }
   ```

4. **Click "Analyze Code"** and wait for results

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Add Languages
Edit `src/components/Editor.js` in the `languages` array:
```javascript
const languages = [
  { value: 'go', label: 'Go' },
  // ... existing languages
];
```

### Modify Result Display
Edit `src/components/Result.js` to change how results are displayed.

## Performance Optimization

### For Production Build
```bash
npm run build
```

Creates an optimized build with:
- Minified JavaScript
- Optimized CSS
- Tree-shaking
- Code splitting

### Size Analysis
```bash
npm install -g source-map-explorer
source-map-explorer 'build/static/js/*.js'
```

## Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json
npm run build
npm run deploy
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Debugging

### Browser DevTools
1. Open Developer Tools (F12)
2. Network tab - Check API calls
3. Console tab - Check for errors
4. Application tab - Check local storage

### React DevTools
Install browser extension:
- [React DevTools for Chrome](https://chrome.google.com/webstore/detail/react-developer-tools)
- [React DevTools for Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

## Next Steps

1. ✅ Frontend is running
2. ✅ Backend is running
3. ⬜ Test the full application
4. ⬜ Deploy to production

## Need Help?

- Check [React Documentation](https://react.dev)
- Check [Tailwind Documentation](https://tailwindcss.com)
- Check [Monaco Editor Documentation](https://microsoft.github.io/monaco-editor/)
- Check [Axios Documentation](https://axios-http.com)

Happy coding! 🎉
