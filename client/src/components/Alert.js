import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

/**
 * Alert Component
 * Displays alerts with auto-dismiss functionality
 */
const Alert = ({
  type = 'error', // 'error', 'success', 'info'
  message,
  details = null,
  onDismiss = null,
  autoDismissAfter = null, // milliseconds
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoDismissAfter) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onDismiss?.();
      }, autoDismissAfter);
      return () => clearTimeout(timer);
    }
  }, [autoDismissAfter, onDismiss]);

  if (!isVisible) return null;

  const alertStyles = {
    error: {
      bg: 'bg-red-900/20',
      border: 'border-red-600/30',
      icon: AlertCircle,
      iconColor: 'text-red-500',
      titleColor: 'text-red-400',
      textColor: 'text-red-300/80',
    },
    success: {
      bg: 'bg-green-900/20',
      border: 'border-green-600/30',
      icon: CheckCircle,
      iconColor: 'text-green-500',
      titleColor: 'text-green-400',
      textColor: 'text-green-300/80',
    },
    info: {
      bg: 'bg-blue-900/20',
      border: 'border-blue-600/30',
      icon: AlertCircle,
      iconColor: 'text-blue-500',
      titleColor: 'text-blue-400',
      textColor: 'text-blue-300/80',
    },
  };

  const style = alertStyles[type];
  const IconComponent = style.icon;

  return (
    <div
      className={`${style.bg} border ${style.border} rounded-lg p-4 flex gap-3 animate-fade-in`}
      role="alert"
    >
      <IconComponent className={`w-5 h-5 ${style.iconColor} flex-shrink-0 mt-0.5`} />
      <div className="flex-1">
        <h3 className={`${style.titleColor} font-semibold`}>
          {type === 'error' && 'Error'}
          {type === 'success' && 'Success'}
          {type === 'info' && 'Info'}
        </h3>
        <p className={`${style.textColor} text-sm mt-1`}>{message}</p>
        {details && <p className={`${style.textColor}/60 text-xs mt-2`}>{details}</p>}
      </div>
      {onDismiss && (
        <button
          onClick={() => {
            setIsVisible(false);
            onDismiss();
          }}
          className="text-dark-400 hover:text-white transition-colors flex-shrink-0"
          aria-label="Dismiss alert"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert;
