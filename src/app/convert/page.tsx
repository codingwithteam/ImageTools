import type { Metadata } from 'next';
import ImageConverterClientPage from './client-page';

export const metadata: Metadata = {
  title: 'Image Format Converter',
  description: 'Easily convert your images between JPG, PNG, and WEBP formats.',
};

export default function ImageConverterPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline">Image Format Converter</h1>
        <p className="text-lg text-muted-foreground mt-2">Switch between formats in a flash.</p>
      </div>
      <ImageConverterClientPage />
    </div>
  );
}
