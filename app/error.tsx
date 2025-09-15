'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h2 className="text-xl font-bold text-text-primary mb-2">
          Something went wrong!
        </h2>
        
        <p className="text-text-secondary mb-6">
          We encountered an error while loading SpendMirror. This might be a temporary issue.
        </p>
        
        <button
          onClick={reset}
          className="inline-flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors duration-200"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
        
        <p className="text-xs text-text-secondary mt-4">
          Error ID: {error.digest}
        </p>
      </div>
    </div>
  );
}
