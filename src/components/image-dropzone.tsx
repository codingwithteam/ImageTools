"use client";

import { useState, type DragEvent } from 'react';
import { UploadCloud } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

interface ImageDropzoneProps {
  onFileChange: (file: File | null) => void;
  className?: string;
}

export function ImageDropzone({ onFileChange, className }: ImageDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const placeholderImage = PlaceHolderImages[0];

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        onFileChange(file);
    } else {
        // Handle non-image files if necessary
        console.warn('Please upload an image file.');
        onFileChange(null);
    }
  };

  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardContent className="p-0">
        <label
          htmlFor="file-upload"
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={cn(
            'relative block cursor-pointer aspect-video w-full border-2 border-dashed rounded-lg transition-colors',
            isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
          )}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            {preview || placeholderImage.imageUrl ? (
              <Image
                src={preview || placeholderImage.imageUrl}
                alt={preview ? 'Image preview' : placeholderImage.description}
                fill
                style={{ objectFit: 'contain' }}
                className="p-2"
                data-ai-hint={!preview ? placeholderImage.imageHint : undefined}
              />
            ) : null}
            <div className={cn(
                "z-10 flex flex-col items-center justify-center space-y-2 bg-background/70 backdrop-blur-sm p-4 rounded-lg transition-opacity",
                preview && 'opacity-0 hover:opacity-100'
            )}>
              <UploadCloud className="h-12 w-12 text-muted-foreground" />
              <p className="font-semibold text-foreground">
                Drag & drop your image here
              </p>
              <p className="text-xs text-muted-foreground">or click to browse</p>
            </div>
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </label>
      </CardContent>
    </Card>
  );
}
