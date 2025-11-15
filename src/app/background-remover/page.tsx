import type { Metadata } from 'next';
import BackgroundRemoverClientPage from './client-page';

export const metadata: Metadata = {
  title: 'AI Background Remover',
  description: 'Automatically remove the background from any image with a single click using our powerful AI tool.',
};

export default function BackgroundRemoverPage() {
  return (
    <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">AI Background Remover</h1>
            <p className="text-lg text-muted-foreground mt-2">Upload your image and let our AI do the magic.</p>
        </div>
        <BackgroundRemoverClientPage />
    </div>
  );
}
