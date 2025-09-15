'use client';

import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightCardProps {
  variant?: 'primary' | 'secondary' | 'neutral';
  title: string;
  description: string;
  value?: string;
  trend?: 'up' | 'down' | 'neutral';
  confidence?: number;
  className?: string;
  onClick?: () => void;
}

export function InsightCard({
  variant = 'neutral',
  title,
  description,
  value,
  trend,
  confidence,
  className,
  onClick,
}: InsightCardProps) {
  const variantStyles = {
    primary: 'bg-blue-50 border-blue-200 text-blue-900',
    secondary: 'bg-green-50 border-green-200 text-green-900',
    neutral: 'bg-surface border-gray-200 text-text-primary',
  };

  const trendIcons = {
    up: <TrendingUp className="w-4 h-4 text-red-500" />,
    down: <TrendingDown className="w-4 h-4 text-green-500" />,
    neutral: <AlertTriangle className="w-4 h-4 text-yellow-500" />,
  };

  return (
    <div
      className={cn(
        'p-4 rounded-lg border shadow-card transition-all duration-200 hover:shadow-lg',
        variantStyles[variant],
        onClick && 'cursor-pointer hover:scale-105',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-base font-semibold">{title}</h3>
        {trend && trendIcons[trend]}
      </div>
      
      <p className="text-sm opacity-80 mb-3">{description}</p>
      
      <div className="flex items-center justify-between">
        {value && (
          <span className="text-lg font-bold">{value}</span>
        )}
        
        {confidence && (
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-3 h-3 text-green-500" />
            <span className="text-xs opacity-70">{confidence}% confident</span>
          </div>
        )}
      </div>
    </div>
  );
}
