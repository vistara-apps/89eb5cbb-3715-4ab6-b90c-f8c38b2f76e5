'use client';

import { Calendar, Users, Target, CheckCircle, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDate, calculateProgress } from '@/lib/utils';

interface ChallengeCardProps {
  variant?: 'active' | 'completed';
  challenge: {
    id: string;
    name: string;
    description: string;
    startDate: Date;
    endDate: Date;
    type: 'individual' | 'group';
    goal: string;
    progress?: number;
    target?: number;
  };
  className?: string;
  onJoin?: (challengeId: string) => void;
  onView?: (challengeId: string) => void;
}

export function ChallengeCard({
  variant = 'active',
  challenge,
  className,
  onJoin,
  onView,
}: ChallengeCardProps) {
  const progress = challenge.progress && challenge.target 
    ? calculateProgress(challenge.progress, challenge.target)
    : 0;

  const isCompleted = variant === 'completed';
  const daysLeft = Math.ceil((challenge.endDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div
      className={cn(
        'bg-surface rounded-lg p-4 shadow-card border transition-all duration-200 hover:shadow-lg',
        isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-200',
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-text-primary mb-1">
            {challenge.name}
          </h3>
          <p className="text-sm text-text-secondary">
            {challenge.description}
          </p>
        </div>
        
        {isCompleted && (
          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 ml-2" />
        )}
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-xs text-text-secondary">
          <Calendar className="w-3 h-3 mr-1" />
          <span>{formatDate(challenge.startDate)} - {formatDate(challenge.endDate)}</span>
        </div>
        
        <div className="flex items-center text-xs text-text-secondary">
          <Users className="w-3 h-3 mr-1" />
          <span className="capitalize">{challenge.type} challenge</span>
        </div>
        
        <div className="flex items-center text-xs text-text-secondary">
          <Target className="w-3 h-3 mr-1" />
          <span>{challenge.goal}</span>
        </div>

        {!isCompleted && daysLeft > 0 && (
          <div className="flex items-center text-xs text-text-secondary">
            <Clock className="w-3 h-3 mr-1" />
            <span>{daysLeft} days left</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {challenge.progress !== undefined && challenge.target && (
        <div className="mb-4">
          <div className="flex justify-between text-xs text-text-secondary mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                isCompleted ? 'bg-green-500' : 'bg-primary'
              )}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        {!isCompleted && onJoin && (
          <button
            onClick={() => onJoin(challenge.id)}
            className="flex-1 bg-primary text-white py-2 px-4 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors duration-200"
          >
            Join Challenge
          </button>
        )}
        
        {onView && (
          <button
            onClick={() => onView(challenge.id)}
            className={cn(
              'flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200',
              isCompleted
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-gray-100 text-text-primary hover:bg-gray-200'
            )}
          >
            View Details
          </button>
        )}
      </div>
    </div>
  );
}
