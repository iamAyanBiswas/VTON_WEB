"use client";

import React, { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, Image as ImageIcon, X, Link } from 'lucide-react';
import { cn } from '@/lib/utils';

const CONFIG={
  redirect:'/404'
}

interface ImageUploadProps {
  label: string;
  placeholder: string;
  value?: ImageInput;
  onChange: (value: ImageInput) => void;
  className?: string;
}

export function ImageUpload({
  label,
  placeholder,
  value,
  onChange,
  className
}: ImageUploadProps) {

  const router=useRouter()

  const [isDragActive, setIsDragActive] = useState(false);


  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));

    if (imageFile) {
      const reader = new FileReader();
      reader.onload = () => {
        onChange({
          isPublicURLAvailable:false,
          file: imageFile,
          preview: reader.result as string
        });
      };
      reader.readAsDataURL(imageFile);
    }
  }, [onChange]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        onChange({
          isPublicURLAvailable:false,
          file,
          preview: reader.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  }, [onChange]);



  const clearImage = useCallback(() => {
    onChange({isPublicURLAvailable:false});
  }, [onChange]);

  return (
    <div className={cn("space-y-3", className)}>
      <label className="block text-sm font-medium text-foreground">
        {label}
      </label>

      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-all duration-200 ease-in-out",
          "hover:border-primary/50 hover:bg-muted/50",
          isDragActive
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-border",
          value?.preview ? "border-solid border-primary/20" : ""
        )}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragActive(true);
        }}
        onDragLeave={() => setIsDragActive(false)}
      >
        {value?.preview ? (
          <div className="relative">
            <img
              src={value.preview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-md"
              onError={()=>{
                value?.isPublicURLAvailable==true?router.replace(`${CONFIG.redirect}/?message=Unexpected Error during process the ${label}`):''
              }}
            />
            <button
              onClick={clearImage}
              className="absolute top-2 right-2 p-1 bg-background/80 backdrop-blur-sm 
                         rounded-full hover:bg-background shadow-md transition-colors"
              aria-label="Remove image"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 p-3 bg-muted rounded-full">
              <ImageIcon className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground mb-1">
              {placeholder}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              Drag and drop an image here, or click to browse
            </p>

            <div className="flex gap-2">
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-primary 
                                 text-primary-foreground rounded-md hover:bg-primary/90 
                                 transition-colors cursor-pointer">
                <Upload className="h-4 w-4" />
                Browse Files
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="sr-only"
                />
              </label>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}