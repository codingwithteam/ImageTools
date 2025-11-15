'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ImageDropzone } from '@/components/image-dropzone';
import { fileToDataUrl, downloadDataUrl } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Download, Repeat } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type Format = 'jpeg' | 'png' | 'webp';

const conversionMap: Record<string, Format[]> = {
  'image/jpeg': ['png', 'webp'],
  'image/png': ['jpeg', 'webp'],
  'image/webp': ['jpeg', 'png'],
};

const mimeToFormat: Record<string, string> = {
    'image/jpeg': 'JPG',
    'image/png': 'PNG',
    'image/webp': 'WEBP',
}

export default function ImageConverterClientPage() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageDataUrl, setOriginalImageDataUrl] = useState<string | null>(null);
  const [convertedImageDataUrl, setConvertedImageDataUrl] = useState<string | null>(null);
  const [fromFormat, setFromFormat] = useState<string | null>(null);
  const [toFormat, setToFormat] = useState<Format | null>(null);
  const [possibleToFormats, setPossibleToFormats] = useState<Format[]>([]);

  const { toast } = useToast();

  useEffect(() => {
    if (originalImage) {
        const fileType = originalImage.type;
        setFromFormat(mimeToFormat[fileType] || 'UNKNOWN');
        const possible = conversionMap[fileType] || [];
        setPossibleToFormats(possible);
        setToFormat(possible[0] || null);
    } else {
        setFromFormat(null);
        setPossibleToFormats([]);
        setToFormat(null);
    }
  }, [originalImage]);


  const handleFileChange = async (file: File | null) => {
    setOriginalImage(file);
    setConvertedImageDataUrl(null);
    if (file) {
      if (!conversionMap[file.type]) {
          toast({ title: 'Unsupported Format', description: `Cannot convert from ${file.type}. Please use JPG, PNG, or WEBP.`, variant: 'destructive' });
          setOriginalImage(null);
          setOriginalImageDataUrl(null);
          return;
      }
      const dataUrl = await fileToDataUrl(file);
      setOriginalImageDataUrl(dataUrl);
    } else {
      setOriginalImageDataUrl(null);
    }
  };

  const handleConvert = () => {
    if (!originalImageDataUrl || !toFormat) {
      toast({ title: 'Error', description: 'Please select an image and target format.', variant: 'destructive' });
      return;
    }

    const img = document.createElement('img');
    img.src = originalImageDataUrl;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if(fromFormat === 'PNG' && toFormat === 'jpeg') {
            ctx.fillStyle = '#FFFFFF'; // Set a white background for JPG from PNG
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL(`image/${toFormat}`);
        setConvertedImageDataUrl(dataUrl);
        toast({ title: 'Success!', description: `Image converted to ${toFormat.toUpperCase()} successfully.` });
      }
    };
    img.onerror = () => {
        toast({ title: 'Error', description: 'Could not load image for conversion.', variant: 'destructive' });
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Image to Convert</CardTitle>
        <CardDescription>Easily convert images between JPG, PNG, and WEBP formats.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <ImageDropzone onFileChange={handleFileChange} />
        
        {originalImage && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="text-center md:text-left">
                    <p className="text-sm font-medium">From: <span className="font-bold text-primary">{fromFormat}</span></p>
                </div>
                 <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">To:</span>
                    <Select
                        onValueChange={(value: Format) => setToFormat(value)}
                        value={toFormat || undefined}
                        disabled={possibleToFormats.length === 0}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select target format" />
                        </SelectTrigger>
                        <SelectContent>
                            {possibleToFormats.map(f => (
                                <SelectItem key={f} value={f}>{f.toUpperCase()}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                 </div>
            </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-center font-semibold mb-2">Original</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden border">
              {originalImageDataUrl && <Image src={originalImageDataUrl} alt="Original" fill style={{ objectFit: 'contain' }} />}
            </div>
          </div>
          <div>
            <h3 className="text-center font-semibold mb-2">Converted</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden border">
              {convertedImageDataUrl && <Image src={convertedImageDataUrl} alt="Converted" fill style={{ objectFit: 'contain' }} />}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={handleConvert} disabled={!originalImage || !toFormat} size="lg">
          <Repeat className="mr-2 h-4 w-4" />
          Convert
        </Button>
        {convertedImageDataUrl && toFormat &&(
          <Button onClick={() => downloadDataUrl(convertedImageDataUrl, `converted-${originalImage?.name.split('.')[0]}.${toFormat}`)} variant="outline" size="lg">
            <Download className="mr-2 h-4 w-4" />
            Download Converted Image
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
