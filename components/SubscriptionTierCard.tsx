'use client';

import { Check, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SubscriptionTier } from '@/lib/types';

interface SubscriptionTierCardProps {
  tier: SubscriptionTier;
  isCurrentTier?: boolean;
  onUpgrade?: () => void;
  className?: string;
}

export function SubscriptionTierCard({
  tier,
  isCurrentTier = false,
  onUpgrade,
  className,
}: SubscriptionTierCardProps) {
  const isPremium = tier.name === 'premium';

  return (
    <div
      className={cn(
        'bg-surface rounded-lg p-6 shadow-card border transition-all duration-200 hover:shadow-lg',
        isPremium ? 'border-primary bg-blue-50' : 'border-gray-200',
        isCurrentTier && 'ring-2 ring-primary',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary capitalize">
            {tier.name}
          </h3>
          {isPremium && (
            <div className="flex items-center space-x-1 mt-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="text-sm text-yellow-600">Most Popular</span>
            </div>
          )}
        </div>
        
        <div className="text-right">
          <div className="text-2xl font-bold text-text-primary">
            ${tier.price}
          </div>
          <div className="text-sm text-text-secondary">
            {tier.price === 0 ? 'Free' : 'per month'}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-6">
        {tier.features.map((feature, index) => (
          <div key={index} className="flex items-start space-x-2">
            <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-text-primary">{feature}</span>
          </div>
        ))}
      </div>

      {/* Limits */}
      <div className="bg-gray-50 rounded-md p-3 mb-6">
        <h4 className="text-sm font-medium text-text-primary mb-2">
          Monthly Limits
        </h4>
        <div className="space-y-1 text-xs text-text-secondary">
          <div>
            AI Analysis: {tier.limits.aiAnalysisPerMonth === -1 ? 'Unlimited' : tier.limits.aiAnalysisPerMonth}
          </div>
          <div>
            Challenges: {tier.limits.challengesPerMonth === -1 ? 'Unlimited' : tier.limits.challengesPerMonth}
          </div>
          <div>
            Shares: {tier.limits.sharesPerMonth === -1 ? 'Unlimited' : tier.limits.sharesPerMonth}
          </div>
        </div>
      </div>

      {/* Action Button */}
      {isCurrentTier ? (
        <div className="w-full py-2 px-4 bg-gray-100 text-text-secondary text-center rounded-md font-medium">
          Current Plan
        </div>
      ) : (
        <button
          onClick={onUpgrade}
          className={cn(
            'w-full py-2 px-4 rounded-md font-medium transition-colors duration-200',
            isPremium
              ? 'bg-primary text-white hover:bg-blue-600'
              : 'bg-gray-100 text-text-primary hover:bg-gray-200'
          )}
        >
          {tier.price === 0 ? 'Downgrade' : 'Upgrade'}
        </button>
      )}
    </div>
  );
}
