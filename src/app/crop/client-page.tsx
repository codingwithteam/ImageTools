'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageDropzone } from '@/components/image-dropzone';
import { fileToDataUrl, downloadDataUrl } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Download, Crop } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ImageCropperClientPage() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageDataUrl, setOriginalImageDataUrl] = useState<string | null>(null);
  const [croppedImageDataUrl, setCroppedImageDataUrl] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0, width: 100, height: 100 });
  const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0 });
  const { toast } = useToast();

  const handleFileChange = async (file: File | null) => {
    setOriginalImage(file);
    setCroppedImageDataUrl(null);
    if (file) {
      const dataUrl = await fileToDataUrl(file);
      setOriginalImageDataUrl(dataUrl);
      const img = document.createElement('img');
      img.src = dataUrl;
      img.onload = () => {
        setImgDimensions({ width: img.width, height: img.height });
        setCrop({ x: 0, y: 0, width: img.width, height: img.height });
      };
    } else {
      setOriginalImageDataUrl(null);
    }
  };

  const handleCrop = () => {
    if (!originalImageDataUrl) {
      toast({ title: 'Error', description: 'Please upload an image first.', variant: 'destructive' });
      return;
    }

    const img = document.createElement('img');
    img.src = originalImageDataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Clamp crop values to be within image bounds
        const x = Math.max(0, crop.x);
        const y = Math.max(0, crop.y);
        const width = Math.min(img.width - x, crop.width);
        const height = Math.min(img.height - y, crop.height);
        
        if (width <= 0 || height <= 0) {
            toast({ title: 'Error', description: 'Crop dimensions must be positive values.', variant: 'destructive'});
            return;
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, x, y, width, height, 0, 0, width, height);

        setCroppedImageDataUrl(canvas.toDataURL(originalImage?.type));
        toast({ title: 'Success!', description: 'Image cropped successfully.' });
      }
    };
    img.onerror = () => {
        toast({ title: 'Error', description: 'Could not load image for cropping.', variant: 'destructive' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCrop(prev => ({ ...prev, [name]: parseInt(value, 10) || 0 }));
  };

  return (
    <Card className="max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle>Upload and Crop Image</CardTitle>
        <CardDescription>
            This is a basic cropper. For a visual interface, a third-party library is recommended.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ImageDropzone onFileChange={handleFileChange} className="max-w-md mx-auto" />
        
        {originalImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <Label htmlFor="x">X</Label>
              <Input id="x" name="x" type="number" value={crop.x} onChange={handleInputChange} max={imgDimensions.width} />
            </div>
            <div>
              <Label htmlFor="y">Y</Label>
              <Input id="y" name="y" type="number" value={crop.y} onChange={handleInputChange} max={imgDimensions.height} />
            </div>
            <div>
              <Label htmlFor="width">Width</Label>
              <Input id="width" name="width" type="number" value={crop.width} onChange={handleInputChange} max={imgDimensions.width} />
            </div>
            <div>
              <Label htmlFor="height">Height</Label>
              <Input id="height" name="height" type="number" value={crop.height} onChange={handleInputChange} max={imgDimensions.height} />
            </div>
          </div>
        )}

        {croppedImageDataUrl && (
          <div className="text-center">
            <h3 className="font-semibold mb-2">Cropped Preview</h3>
            <div className="max-w-md mx-auto aspect-auto relative bg-muted rounded-lg overflow-hidden border">
              <Image src={croppedImageDataUrl} alt="Cropped preview" width={crop.width} height={crop.height} style={{ maxWidth: '100%', height: 'auto' }} />
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={handleCrop} disabled={!originalImage} size="lg">
          <Crop className="mr-2 h-4 w-4" />
          Apply Crop
        </Button>
        {croppedImageDataUrl && (
          <Button onClick={() => downloadDataUrl(croppedImageDataUrl, `cropped-${originalImage?.name}`)} variant="outline" size="lg">
            <Download className="mr-2 h-4 w-4" />
            Download Cropped Image
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
