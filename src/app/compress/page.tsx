import type { Metadata } from 'next';
import ImageCompressorClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Image Compressor',
  description: 'Compress and optimize your images to reduce file size while maintaining quality.',
};

export default function ImageCompressorPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Image Compressor</h1>
        <p className="text-lg text-muted-foreground mt-2">Adjust the quality to find the perfect balance between size and clarity.</p>
      </div>
      <ImageCompressorClientPage />
    </div>
  );
}
