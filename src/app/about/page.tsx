import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About Us',
};

export default function AboutPage() {
  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">About ImageMagic</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-lg text-foreground/80">
          <p>
            ImageMagic was born from a simple idea: image editing should be powerful, accessible, and fast. In a world where visual content is king, we saw a need for a tool that could handle common editing tasks without the complexity and cost of professional software.
          </p>
          <p>
            Our mission is to empower creators, marketers, and everyday users with a suite of intelligent image editing tools. Whether you're optimizing photos for a website, creating marketing materials, or just having fun with pictures, ImageMagic provides the features you need in a clean, intuitive interface.
          </p>
          <p>
            We leverage the latest in AI technology to offer features like one-click background removal, alongside essential tools for compression, cropping, and format conversion. Our focus is on delivering high-quality results with minimal effort from the user.
          </p>
          <p>
            Thank you for choosing ImageMagic. We're constantly working to improve our tools and add new features. We hope our app helps you create something amazing!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
