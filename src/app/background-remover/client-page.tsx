'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ImageDropzone } from '@/components/image-dropzone';
import { fileToDataUrl, downloadDataUrl } from '@/lib/utils';
import { removeBackgroundAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Download, Sparkles, AlertCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


export default function BackgroundRemoverClientPage() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageDataUrl, setOriginalImageDataUrl] = useState<string | null>(null);
  const [processedImageDataUrl, setProcessedImageDataUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = async (file: File | null) => {
    setOriginalImage(file);
    setProcessedImageDataUrl(null);
    setError(null);
    if (file) {
      const dataUrl = await fileToDataUrl(file);
      setOriginalImageDataUrl(dataUrl);
    } else {
      setOriginalImageDataUrl(null);
    }
  };

  const handleRemoveBackground = async () => {
    if (!originalImageDataUrl) {
      toast({
        title: 'No Image Selected',
        description: 'Please upload an image first.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setProcessedImageDataUrl(null);

    const result = await removeBackgroundAction({ photoDataUri: originalImageDataUrl });

    setIsLoading(false);

    if ('error' in result) {
      setError(result.error);
      toast({
        title: 'Error',
        description: result.error,
        variant: 'destructive',
      });
    } else {
      setProcessedImageDataUrl(result.processedPhotoDataUri);
      toast({
        title: 'Success!',
        description: 'Background removed successfully.',
      });
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>Upload Your Image</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ImageDropzone onFileChange={handleFileChange} />
        {error && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Processing Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-center font-semibold mb-2">Original</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden border">
              {originalImageDataUrl && (
                <Image src={originalImageDataUrl} alt="Original" fill style={{ objectFit: 'contain' }} />
              )}
            </div>
          </div>
          <div>
            <h3 className="text-center font-semibold mb-2">Result</h3>
            <div className="aspect-video relative bg-muted rounded-lg overflow-hidden border">
              {isLoading && <Skeleton className="w-full h-full" />}
              {processedImageDataUrl && !isLoading && (
                <Image src={processedImageDataUrl} alt="Processed" fill style={{ objectFit: 'contain' }} />
              )}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={handleRemoveBackground} disabled={!originalImage || isLoading} size="lg" className="w-full sm:w-auto">
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? 'Processing...' : 'Remove Background'}
        </Button>
        {processedImageDataUrl && (
          <Button onClick={() => downloadDataUrl(processedImageDataUrl, 'background-removed.png')} variant="outline" size="lg" className="w-full sm:w-auto">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
