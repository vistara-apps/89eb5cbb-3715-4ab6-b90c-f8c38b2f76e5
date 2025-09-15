'use client';

import { useState } from 'react';
import { User, Settings, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavHeaderProps {
  variant?: 'default' | 'withUserAvatar';
  userName?: string;
  userAvatar?: string;
  className?: string;
}

export function NavHeader({ 
  variant = 'default', 
  userName = 'User',
  userAvatar,
  className 
}: NavHeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className={cn(
      'flex items-center justify-between p-4 bg-surface shadow-card',
      className
    )}>
      <div className="flex items-center space-x-3">
        <div className="flex flex-col">
          <h1 className="text-xl font-semibold text-text-primary">
            SpendMirror 2.0
          </h1>
          <p className="text-sm font-light text-text-secondary">
            Master your spending emotions
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Notifications */}
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="relative p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-text-secondary" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
        </button>

        {/* Settings */}
        <button
          className="p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5 text-text-secondary" />
        </button>

        {/* User Avatar */}
        {variant === 'withUserAvatar' && (
          <div className="flex items-center space-x-2">
            {userAvatar ? (
              <img
                src={userAvatar}
                alt={userName}
                className="w-8 h-8 rounded-full object-cover"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            )}
            <span className="text-sm font-medium text-text-primary hidden sm:block">
              {userName}
            </span>
          </div>
        )}
      </div>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <div className="absolute top-16 right-4 w-80 bg-surface rounded-lg shadow-card border border-gray-200 z-50">
          <div className="p-4">
            <h3 className="text-base font-semibold text-text-primary mb-3">
              Notifications
            </h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-md">
                <p className="text-sm text-text-primary">
                  New AI insight available for your recent spending
                </p>
                <p className="text-xs text-text-secondary mt-1">2 hours ago</p>
              </div>
              <div className="p-3 bg-green-50 rounded-md">
                <p className="text-sm text-text-primary">
                  Challenge completed: No-Spend Weekend!
                </p>
                <p className="text-xs text-text-secondary mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
