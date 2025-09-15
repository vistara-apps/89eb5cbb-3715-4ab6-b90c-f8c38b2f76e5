'use client';

import { Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AIResponseBubbleProps {
  variant: 'user' | 'agent';
  message: string;
  timestamp?: Date;
  confidence?: number;
  className?: string;
}

export function AIResponseBubble({
  variant,
  message,
  timestamp,
  confidence,
  className,
}: AIResponseBubbleProps) {
  const isUser = variant === 'user';

  return (
    <div
      className={cn(
        'flex items-start space-x-3 mb-4',
        isUser ? 'flex-row-reverse space-x-reverse' : '',
        className
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
          isUser ? 'bg-primary' : 'bg-accent'
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Message Bubble */}
      <div
        className={cn(
          'max-w-xs lg:max-w-md px-4 py-2 rounded-lg',
          isUser
            ? 'bg-primary text-white rounded-br-none'
            : 'bg-gray-100 text-text-primary rounded-bl-none'
        )}
      >
        <p className="text-sm">{message}</p>
        
        {/* Metadata */}
        <div className="flex items-center justify-between mt-2 text-xs opacity-70">
          {timestamp && (
            <span>
              {timestamp.toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          )}
          
          {!isUser && confidence && (
            <span className="ml-2">
              {confidence}% confident
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
