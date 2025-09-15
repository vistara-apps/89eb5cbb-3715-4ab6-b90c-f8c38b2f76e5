'use client';

import { useState, useEffect } from 'react';
import { Share2, Copy, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SocialShareButtonProps {
  variant?: 'default';
  title: string;
  description: string;
  imageUrl?: string;
  url?: string;
  className?: string;
}

export function SocialShareButton({
  variant = 'default',
  title,
  description,
  imageUrl,
  url,
  className,
}: SocialShareButtonProps) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentUrl(url || window.location.href);
    }
  }, [url]);
  const [isSharing, setIsSharing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (!currentUrl) return;

    setIsSharing(true);

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text: description,
          url: currentUrl,
        });
      } else {
        // Fallback to copying to clipboard
        await navigator.clipboard.writeText(`${title}\n${description}\n${currentUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.error('Error sharing:', error);
    } finally {
      setIsSharing(false);
    }
  };

  const generateFrameImage = async () => {
    // This would generate a shareable image for Farcaster frames
    // For now, we'll use a placeholder implementation
    return '/api/generate-share-image?' + new URLSearchParams({
      title,
      description,
    }).toString();
  };

  return (
    <button
      onClick={handleShare}
      disabled={isSharing}
      className={cn(
        'flex items-center space-x-2 bg-accent text-white py-2 px-4 rounded-md text-sm font-medium transition-all duration-200 hover:bg-cyan-600 disabled:opacity-50',
        className
      )}
    >
      {copied ? (
        <Check className="w-4 h-4" />
      ) : (
        <Share2 className="w-4 h-4" />
      )}
      <span>
        {isSharing ? 'Sharing...' : copied ? 'Copied!' : 'Share Progress'}
      </span>
    </button>
  );
}
