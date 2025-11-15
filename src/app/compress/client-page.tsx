'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageDropzone } from '@/components/image-dropzone';
import { fileToDataUrl, downloadDataUrl } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Download, Image as ImageIcon, FileDigit } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

export default function ImageCompressorClientPage() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageDataUrl, setOriginalImageDataUrl] = useState<string | null>(null);
  const [compressedImageDataUrl, setCompressedImageDataUrl] = useState<string | null>(null);
  const [quality, setQuality] = useState(80);
  const [originalSize, setOriginalSize] = useState<number | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleFileChange = async (file: File | null) => {
    setOriginalImage(file);
    setCompressedImageDataUrl(null);
    setCompressedSize(null);
    if (file) {
      setOriginalSize(file.size);
      const dataUrl = await fileToDataUrl(file);
      setOriginalImageDataUrl(dataUrl);
    } else {
      setOriginalImageDataUrl(null);
      setOriginalSize(null);
    }
  };
  
  const formatFileSize = (bytes: number | null) => {
    if (bytes === null) return 'N/A';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const compressImage = useCallback(() => {
    if (!originalImageDataUrl) return;

    setIsProcessing(true);
    const img = document.createElement('img');
    img.src = originalImageDataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const mimeType = originalImage?.type === 'image/png' ? 'image/png' : 'image/jpeg';
        const dataUrl = canvas.toDataURL(mimeType, quality / 100);
        setCompressedImageDataUrl(dataUrl);
        
        // Estimate size
        const base64Length = dataUrl.length - (dataUrl.indexOf(',') + 1);
        const padding = (dataUrl.charAt(dataUrl.length - 2) === '=') ? 2 : ((dataUrl.charAt(dataUrl.length - 1) === '=') ? 1 : 0);
        const sizeInBytes = base64Length * 0.75 - padding;
        setCompressedSize(sizeInBytes);

        setIsProcessing(false);
      }
    };
    img.onerror = () => {
        setIsProcessing(false);
        toast({ title: 'Error', description: 'Could not load image for compression.', variant: 'destructive' });
    }
  }, [originalImageDataUrl, quality, originalImage, toast]);

  useEffect(() => {
    const handler = setTimeout(() => {
        if (originalImageDataUrl) {
            compressImage();
        }
    }, 500); // Debounce compression
    return () => clearTimeout(handler);
  }, [quality, originalImageDataUrl, compressImage]);


  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Image to Compress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ImageDropzone onFileChange={handleFileChange} />
        
        <div className="space-y-4">
            <Label htmlFor="quality-slider">Quality: {quality}%</Label>
            <Slider
                id="quality-slider"
                value={[quality]}
                onValueChange={(value) => setQuality(value[0])}
                max={100}
                step={1}
                disabled={!originalImage}
            />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg bg-card">
            <h3 className="text-center font-semibold mb-2">Original</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden">
              {originalImageDataUrl && <Image src={originalImageDataUrl} alt="Original" fill style={{ objectFit: 'contain' }} />}
            </div>
            <div className="mt-4 flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><ImageIcon className="h-4 w-4 text-muted-foreground"/> <span>Original</span></div>
                <div className="flex items-center gap-2 font-medium"><FileDigit className="h-4 w-4 text-muted-foreground"/> {formatFileSize(originalSize)}</div>
            </div>
          </div>
          <div className="p-4 border rounded-lg bg-card">
            <h3 className="text-center font-semibold mb-2">Compressed</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden">
              {isProcessing && <div className="w-full h-full flex items-center justify-center">Processing...</div>}
              {compressedImageDataUrl && !isProcessing && <Image src={compressedImageDataUrl} alt="Compressed" fill style={{ objectFit: 'contain' }} />}
            </div>
             <div className="mt-4 flex justify-between items-center text-sm">
                <div className="flex items-center gap-2"><ImageIcon className="h-4 w-4 text-muted-foreground"/> <span>Compressed</span></div>
                <div className="flex items-center gap-2 font-medium"><FileDigit className="h-4 w-4 text-muted-foreground"/> {formatFileSize(compressedSize)}</div>
            </div>
            {originalSize && compressedSize && (
                <div className="mt-2 text-center text-xs text-green-600 font-medium">
                    Reduction: {(((originalSize - compressedSize) / originalSize) * 100).toFixed(1)}%
                </div>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-center">
        <Button onClick={() => downloadDataUrl(compressedImageDataUrl!, `compressed-${originalImage?.name}`)} disabled={!compressedImageDataUrl || isProcessing} size="lg">
          <Download className="mr-2 h-4 w-4" />
          Download Compressed Image
        </Button>
      </CardFooter>
    </Card>
  );
}
