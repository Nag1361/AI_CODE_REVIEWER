import React, { useState, useCallback } from 'react';
import axios from 'axios';
import EditorComponent from './components/Editor';
import ResultComponent from './components/Result';
import Alert from './components/Alert';
import { AlertCircle, Zap, Github, Linkedin } from 'lucide-react';

/**
 * Main App Component
 * Orchestrates the code review application with editor, analysis, and results
 */
function App() {
  const [code, setCode] = useState('// Paste your code here...\nfunction add(a, b) {\n  return a + b;\n}');
  const [language, setLanguage] = useState('javascript');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Backend API URL - adjust if running on different port
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  /**
   * Handle code analysis
   * Sends code to backend for AI analysis
   */
  const handleAnalyze = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to analyze');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);
    setResult(null);

    try {
      console.log(`🚀 Sending ${language} code to backend: ${API_URL}/analyze`);
      
      const response = await axios.post(`${API_URL}/analyze`, {
        code: code.trim(),
        language: language,
      }, {
        timeout: 30000, // 30 second timeout
      });

      if (response.data.success) {
        setResult(response.data);
        setError(null);
        setSuccess('✨ Analysis completed successfully!');
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(response.data.error || 'Failed to analyze code');
      }
    } catch (err) {
      console.error('❌ Analysis error:', err);
      
      // Handle specific error types
      if (err.response?.status === 400) {
        setError(err.response.data.error || 'Invalid input: Please check your code');
      } else if (err.response?.status === 429) {
        setError('⏱️ Rate limited. Please wait a moment and try again.');
      } else if (err.response?.status === 500) {
        setError(
          err.response.data.error || 'Server error. Make sure backend is running and OpenAI API key is set properly.'
        );
      } else if (err.code === 'ECONNABORTED') {
        setError('Request timeout. The server took too long to respond. Please try again.');
      } else if (err.message === 'Network Error' || !err.response) {
        setError('🌐 Cannot connect to backend. Is it running on port 5000?');
      } else {
        setError(err.response?.data?.error || 'Error analyzing code. Please try again.');
      }
      setResult(null);
    } finally {
      setLoading(false);
    }
  }, [code, language, API_URL]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl translate-x-1/2 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header Section */}
        <header className="border-b border-dark-700 bg-dark-800/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg shadow-blue-500/20">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    AI Code Reviewer
                  </h1>
                  <p className="text-dark-400 text-sm md:text-base">
                    Get intelligent feedback on your code in seconds
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-dark-500 text-sm">Powered by OpenAI GPT</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Section */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {/* Success Alert */}
          {success && (
            <div className="mb-6 animate-fade-in">
              <Alert
                type="success"
                message={success}
                onDismiss={() => setSuccess(null)}
                autoDismissAfter={3000}
              />
            </div>
          )}

          {/* Error Alert */}
          {error && (
            <div className="mb-6 animate-fade-in">
              <Alert
                type="error"
                message={error}
                onDismiss={() => setError(null)}
              />
            </div>
          )}

          {/* Editor Component */}
          <section className="mb-12">
            <EditorComponent
              code={code}
              setCode={setCode}
              language={language}
              setLanguage={setLanguage}
              onAnalyze={handleAnalyze}
              isLoading={loading}
            />
          </section>

          {/* Result Component */}
          <section>
            {loading || result ? (
              <ResultComponent result={result} loading={loading} />
            ) : (
              <div className="text-center mt-12 py-16 px-6 bg-gradient-to-br from-dark-800/50 to-dark-900/50 rounded-lg border border-dark-700 hover:border-dark-600 transition-all duration-300">
                <div className="text-6xl mb-4">👋</div>
                <p className="text-lg text-dark-300 font-medium mb-2">Ready to analyze your code?</p>
                <p className="text-dark-500 text-sm max-w-md mx-auto">
                  Paste your code in the editor above and click "Analyze Code" to get AI-powered feedback on bugs, explanations, suggested fixes, and improved code.
                </p>
              </div>
            )}
          </section>
        </main>

        {/* Footer Section */}
        <footer className="border-t border-dark-700 bg-dark-800/50 backdrop-blur-md mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-lg">✨</span> Features
                </h3>
                <ul className="text-dark-400 text-sm space-y-2">
                  <li className="hover:text-white transition-colors">✓ Bug Detection</li>
                  <li className="hover:text-white transition-colors">✓ Code Explanation</li>
                  <li className="hover:text-white transition-colors">✓ Fix Suggestions</li>
                  <li className="hover:text-white transition-colors">✓ Improved Code</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-lg">🗣️</span> Languages
                </h3>
                <ul className="text-dark-400 text-sm space-y-2">
                  <li className="hover:text-white transition-colors">JavaScript, TypeScript</li>
                  <li className="hover:text-white transition-colors">Python, Java</li>
                  <li className="hover:text-white transition-colors">C++, C#, Go</li>
                  <li className="hover:text-white transition-colors">And 10+ more...</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-lg">⚙️</span> Tech Stack
                </h3>
                <ul className="text-dark-400 text-sm space-y-2">
                  <li className="hover:text-white transition-colors">Frontend: React 18</li>
                  <li className="hover:text-white transition-colors">Styling: Tailwind CSS</li>
                  <li className="hover:text-white transition-colors">Backend: Node.js</li>
                  <li className="hover:text-white transition-colors">AI: OpenAI GPT-3.5</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <span className="text-lg">🔗</span> Resources
                </h3>
                <ul className="text-dark-400 text-sm space-y-2">
                  <li>
                    <a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                      <Github className="w-4 h-4" /> GitHub
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                      <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                  </li>
                  <li className="hover:text-white transition-colors">📧 Support</li>
                  <li className="hover:text-white transition-colors">📚 Documentation</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-dark-700 pt-8 text-center text-dark-500 text-sm">
              <p>© 2024 AI Code Reviewer. Built with React & OpenAI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
