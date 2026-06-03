import React from 'react';
import { AlertCircle, BookOpen, Wrench, Code } from 'lucide-react';
import Loader from './Loader';
import ResultCard from './ResultCard';
import Alert from './Alert';

/**
 * ResultComponent
 * Displays code analysis results from AI in organized sections
 * 
 * @param {object} result - Analysis result object with bugs, explanation, fixes, improvedCode
 * @param {boolean} loading - Loading state
 */
const ResultComponent = ({ result, loading }) => {
  // Loading state
  if (loading) {
    return <Loader message="🔍 Analyzing your code with AI..." />;
  }

  // No result
  if (!result) {
    return null;
  }

  // Handle error response
  if (result.error) {
    return (
      <div className="w-full max-w-4xl mx-auto mt-8">
        <Alert
          type="error"
          message={result.error}
          details={result.details}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 space-y-6">
      {/* Bugs Found */}
      {result.bugs && (
        <ResultCard
          title="🐛 Bugs Found"
          content={result.bugs}
          icon={AlertCircle}
          colorScheme="red"
        />
      )}

      {/* Explanation */}
      {result.explanation && (
        <ResultCard
          title="📖 Explanation"
          content={result.explanation}
          icon={BookOpen}
          colorScheme="blue"
        />
      )}

      {/* Suggested Fixes */}
      {result.fixes && (
        <ResultCard
          title="🔧 Suggested Fixes"
          content={result.fixes}
          icon={Wrench}
          colorScheme="yellow"
        />
      )}

      {/* Improved Code */}
      {result.improvedCode && (
        <ResultCard
          title="✨ Improved Code"
          content={result.improvedCode}
          icon={Code}
          colorScheme="green"
          isCopyable={true}
          copyableText={result.improvedCode}
        />
      )}

      {/* Metadata Section */}
      {result.metadata && (
        <div className="mt-8 pt-6 border-t border-dark-700">
          <details className="cursor-pointer group">
            <summary className="text-dark-400 hover:text-white font-medium transition-colors">
              📊 Analysis Details
            </summary>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {result.metadata.language && (
                <div className="bg-dark-900 p-3 rounded-lg">
                  <p className="text-dark-500 text-xs uppercase tracking-wide">Language</p>
                  <p className="text-white font-medium mt-1">{result.metadata.language}</p>
                </div>
              )}
              {result.metadata.codeLength && (
                <div className="bg-dark-900 p-3 rounded-lg">
                  <p className="text-dark-500 text-xs uppercase tracking-wide">Code Size</p>
                  <p className="text-white font-medium mt-1">{result.metadata.codeLength} chars</p>
                </div>
              )}
              {result.metadata.model && (
                <div className="bg-dark-900 p-3 rounded-lg">
                  <p className="text-dark-500 text-xs uppercase tracking-wide">Model</p>
                  <p className="text-white font-medium mt-1 truncate">{result.metadata.model}</p>
                </div>
              )}
              {result.metadata.usage?.total_tokens && (
                <div className="bg-dark-900 p-3 rounded-lg">
                  <p className="text-dark-500 text-xs uppercase tracking-wide">Tokens Used</p>
                  <p className="text-white font-medium mt-1">{result.metadata.usage.total_tokens}</p>
                </div>
              )}
            </div>
          </details>
        </div>
      )}
    </div>
  );
};

export default ResultComponent;

