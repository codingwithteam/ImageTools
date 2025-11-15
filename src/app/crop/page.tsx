import type { Metadata } from 'next';
import ImageCropperClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Image Cropper',
  description: 'Crop and resize your images to the perfect dimensions with our easy-to-use tool.',
};

export default function ImageCropperPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Image Cropper</h1>
        <p className="text-lg text-muted-foreground mt-2">Define the perfect frame for your photos.</p>
      </div>
      <ImageCropperClientPage />
    </div>
  );
}
