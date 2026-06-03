import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * ResultCard Component
 * Displays a single analysis result section with copy functionality
 */
const ResultCard = ({
  title,
  content,
  icon: Icon,
  colorScheme = 'blue',
  isCopyable = false,
  copyableText = '',
}) => {
  const [isCopied, setIsCopied] = useState(false);

  const colorSchemes = {
    red: {
      border: 'border-red-600/30',
      bg: 'bg-red-900/10',
      icon: 'text-red-500',
      button: 'bg-red-600/20 hover:bg-red-600/30 text-red-400',
    },
    blue: {
      border: 'border-blue-600/30',
      bg: 'bg-blue-900/10',
      icon: 'text-blue-500',
      button: 'bg-blue-600/20 hover:bg-blue-600/30 text-blue-400',
    },
    yellow: {
      border: 'border-yellow-600/30',
      bg: 'bg-yellow-900/10',
      icon: 'text-yellow-500',
      button: 'bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400',
    },
    green: {
      border: 'border-green-600/30',
      bg: 'bg-green-900/10',
      icon: 'text-green-500',
      button: 'bg-green-600/20 hover:bg-green-600/30 text-green-400',
    },
  };

  const scheme = colorSchemes[colorScheme];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyableText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div
      className={`bg-dark-800 border ${scheme.border} ${scheme.bg} rounded-lg overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-${colorScheme}-900/20 animate-fade-in`}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-dark-700 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {Icon && <Icon className={`w-6 h-6 ${scheme.icon}`} />}
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>

        {isCopyable && copyableText && (
          <button
            onClick={handleCopy}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
              isCopied
                ? 'bg-green-600/30 text-green-400'
                : `${scheme.button} text-dark-300`
            }`}
            title="Copy to clipboard"
          >
            {isCopied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="px-6 py-4">
        {content ? (
          <div className="text-dark-200 whitespace-pre-wrap break-words space-y-2 text-sm md:text-base leading-relaxed font-mono">
            {content.split('\n').map((line, idx) => (
              <div
                key={idx}
                className={line.trim().startsWith('•') || line.trim().startsWith('-') ? 'ml-4' : ''}
              >
                {line || <br />}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-dark-500 italic">No {title.toLowerCase()} available</p>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
