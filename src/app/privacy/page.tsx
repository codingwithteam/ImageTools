import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/80">
            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            
            <h2 className="text-2xl font-semibold pt-4">1. Introduction</h2>
            <p>Welcome to ImageMagic. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you use our service and tell you about your privacy rights and how the law protects you.</p>

            <h2 className="text-2xl font-semibold pt-4">2. Data We Collect</h2>
            <p>We do not store your images. All image processing is done in your browser or through a transient, memory-only process on our servers for AI features. Images are not saved to disk or retained after processing is complete.</p>
            <p>We may collect usage data, which is statistical data about our users' browsing actions and patterns, and does not identify any individual.</p>

            <h2 className="text-2xl font-semibold pt-4">3. How We Use Your Data</h2>
            <p>We use the data we collect to operate and maintain our service, to understand and analyze how you use our service, and to develop new products, services, features, and functionality.</p>

            <h2 className="text-2xl font-semibold pt-4">4. Data Security</h2>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed.</p>

            <h2 className="text-2xl font-semibold pt-4">5. Your Legal Rights</h2>
            <p>You have rights under data protection laws in relation to your personal data. These include the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.</p>

            <h2 className="text-2xl font-semibold pt-4">6. Contact Us</h2>
            <p>If you have any questions about this privacy policy, please contact us at privacy@imagemagic.com.</p>
        </CardContent>
      </Card>
    </div>
  );
}
