"use client";

import React from 'react';
import { X, History } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GeneratedImage } from '@/types/vton';

interface HistoryGalleryProps {
  history: GeneratedImage[];
  selectedImage?: GeneratedImage;
  onImageSelect: (image: GeneratedImage) => void;
  onCloseModal: () => void;
  className?: string;
}

export function HistoryGallery({ 
  history, 
  selectedImage, 
  onImageSelect, 
  onCloseModal,
  className 
}: HistoryGalleryProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center gap-2">
        <History className="h-5 w-5 text-muted-foreground" />
        <h2 className="text-xl font-semibold text-foreground">Previous Results</h2>
        <span className="text-sm text-muted-foreground">({history.length})</span>
      </div>
      
      {history.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <History className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No previous results yet</p>
          <p className="text-xs mt-1">Your generated images will appear here</p>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => onImageSelect(item)}
              className="flex-shrink-0 group relative w-24 h-24 rounded-lg overflow-hidden 
                       border-2 border-transparent hover:border-primary/50 
                       transition-all duration-200 hover:scale-105 hover:shadow-lg
                       focus:outline-none focus:ring-2 focus:ring-primary/20 snap-start"
              aria-label={`View result from ${item.timestamp.toLocaleDateString()}`}
            >
              <img
                src={item.url}
                alt="Previous result"
                className="w-full h-full object-cover group-hover:scale-110 
                         transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 
                           transition-colors duration-200" />
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 
                     bg-black/80 backdrop-blur-sm"
          onClick={onCloseModal}
        >
          <div 
            className="relative max-w-4xl max-h-full bg-background rounded-xl 
                       shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onCloseModal}
              className="absolute top-4 right-4 z-10 p-2 bg-background/80 
                       backdrop-blur-sm rounded-full hover:bg-background 
                       shadow-md transition-colors
                       focus:outline-none focus:ring-2 focus:ring-primary/20"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
            
            <img
              src={selectedImage.url}
              alt="Selected result"
              className="w-full h-auto max-h-[80vh] object-contain"
            />
            
            <div className="p-4 border-t border-border bg-muted/30">
              <p className="text-sm text-muted-foreground">
                Generated on {selectedImage.timestamp.toLocaleDateString()} at{' '}
                {selectedImage.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}