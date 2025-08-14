"use client";

import React from 'react';
import { Image as ImageIcon, Download, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface OutputDisplayProps {
  imageUrl?: string;
  isLoading?: boolean;
  className?: string;
}

export function OutputDisplay({ imageUrl, isLoading, className }: OutputDisplayProps) {
const handleDownload = () => {
  if (imageUrl) {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `vton-result-${Date.now()}.jpg`;
    document.body.appendChild(link); // required for Firefox
    link.click();
    document.body.removeChild(link);
  }
};


  const handleShare = async () => {
    if (imageUrl && navigator.share) {
      try {
        await navigator.share({
          title: 'Virtual Try-On Result',
          text: 'Check out my virtual try-on result!',
          url: imageUrl,
        });
      } catch (error) {
        // Fallback to copying URL
        navigator.clipboard.writeText(imageUrl);
      }
    }
  };

  return (
    <div className={cn("space-y-4", className)}>
      <h2 className="text-xl font-semibold text-foreground">Generated Result</h2>
      
      <div className="relative bg-muted/30 border border-border rounded-xl overflow-hidden 
                     shadow-sm hover:shadow-md transition-shadow duration-200">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-primary/20 border-t-primary 
                             rounded-full animate-spin" />
              <div className="absolute inset-2 border-2 border-primary/10 rounded-full 
                             animate-ping" />
            </div>
            <p className="text-sm text-muted-foreground animate-pulse">
              Generating your virtual try-on...
            </p>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" 
                   style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" 
                   style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" 
                   style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        ) : imageUrl ? (
          <div className="relative group">
            <img
              src={imageUrl}
              alt="Virtual try-on result"
              className="w-full h-auto max-h-[600px] object-contain"
            />
            
            {/* Action buttons overlay */}
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 
                           transition-opacity duration-200">
              <button
                onClick={handleDownload}
                className="p-2 bg-background/80 backdrop-blur-sm rounded-lg 
                         hover:bg-background shadow-md transition-colors
                         focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-label="Download image"
              >
                <Download className="h-4 w-4" />
              </button>
              <button
                onClick={handleShare}
                className="p-2 bg-background/80 backdrop-blur-sm rounded-lg 
                         hover:bg-background shadow-md transition-colors
                         focus:outline-none focus:ring-2 focus:ring-primary/20"
                aria-label="Share image"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="mb-4 p-4 bg-muted rounded-full">
              <ImageIcon className="h-12 w-12 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground mb-2">
              Your generated image will appear here
            </p>
            <p className="text-sm text-muted-foreground max-w-md">
              Upload a person image and a garment image, then click Generate to see 
              the virtual try-on result
            </p>
          </div>
        )}
      </div>
    </div>
  );
}