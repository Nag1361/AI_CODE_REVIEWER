import React from 'react';
import Editor from '@monaco-editor/react';
import { Code2, Zap } from 'lucide-react';

/**
 * Editor Component
 * Provides Monaco Editor for code input with language selection
 * 
 * @param {string} code - Current code value
 * @param {function} setCode - Function to update code
 * @param {string} language - Selected programming language
 * @param {function} setLanguage - Function to update language
 * @param {function} onAnalyze - Function to trigger code analysis
 * @param {boolean} isLoading - Loading state
 */
const EditorComponent = ({
  code,
  setCode,
  language,
  setLanguage,
  onAnalyze,
  isLoading,
}) => {
  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'csharp', label: 'C#' },
    { value: 'golang', label: 'Go' },
    { value: 'ruby', label: 'Ruby' },
    { value: 'php', label: 'PHP' },
    { value: 'rust', label: 'Rust' },
  ];

  const handleClearCode = () => {
    setCode('');
  };

  return (
    <div className="w-full">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-dark-800/80 to-dark-700/80 backdrop-blur-md rounded-t-lg border border-dark-700 border-b-0 p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg">
              <Code2 className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Code Editor</h2>
          </div>
          <button
            onClick={handleClearCode}
            className="px-4 py-2 text-sm text-dark-400 hover:text-white hover:bg-dark-700/50 rounded-lg transition-all duration-200 font-medium"
            title="Clear code"
          >
            🗑️ Clear
          </button>
        </div>

        {/* Language Selection and Analyze */}
        <div className="flex items-center gap-4 flex-wrap">
          <label htmlFor="language-select" className="text-dark-300 font-medium">
            Language:
          </label>
          <select
            id="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-4 py-2 bg-dark-700 border border-dark-600 text-white rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 hover:border-dark-500"
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>

          {/* Analyze Button */}
          <button
            onClick={onAnalyze}
            disabled={isLoading || code.trim().length === 0}
            className={`ml-auto px-6 py-2 font-semibold rounded-lg transition-all duration-200 flex items-center gap-2 shadow-lg transform hover:scale-105 disabled:scale-100 disabled:hover:scale-100 ${
              isLoading || code.trim().length === 0
                ? 'bg-dark-600 text-dark-400 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-blue-900/50 hover:shadow-blue-800/50'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5" />
                <span>Analyze Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Section */}
      <div className="bg-dark-900 border border-dark-700 border-t-0 rounded-b-lg overflow-hidden shadow-2xl transition-all duration-300 hover:border-dark-600">
        <div className="h-96 md:h-[500px] lg:h-[600px]">
          <Editor
            height="100%"
            language={language}
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="vs-dark"
            loading={<div className="flex items-center justify-center h-full text-dark-400">Loading editor...</div>}
            options={{
              minimap: { enabled: true, scale: 2 },
              fontSize: 14,
              fontFamily: "'Fira Code', 'Monaco', 'Courier New', monospace",
              fontLigatures: true,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              formatOnPaste: true,
              formatOnType: true,
              autoClosingBrackets: 'always',
              autoClosingQuotes: 'always',
              suggestOnTriggerCharacters: true,
              tabSize: 2,
              insertSpaces: true,
              quickSuggestions: true,
              smoothScrolling: true,
            }}
          />
        </div>
      </div>

      {/* Character Count */}
      <div className="mt-3 px-2 text-right text-sm text-dark-500 font-medium">
        📝 {code.length} characters {code.split('\n').length} lines
      </div>
    </div>
  );
};

export default EditorComponent;
