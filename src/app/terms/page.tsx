import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
};

export default function TermsPage() {
  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Terms and Conditions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-foreground/80">
            <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <h2 className="text-2xl font-semibold pt-4">1. Agreement to Terms</h2>
            <p>By using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.</p>

            <h2 className="text-2xl font-semibold pt-4">2. Use of Service</h2>
            <p>ImageMagic provides a suite of online image editing tools. You are granted a non-exclusive, non-transferable, revocable license to access and use the service strictly in accordance with these terms.</p>
            <p>You agree not to use the service for any unlawful purpose or to violate any laws in your jurisdiction. You are responsible for any content you process through our service.</p>

            <h2 className="text-2xl font-semibold pt-4">3. Intellectual Property</h2>
            <p>The Service and its original content (excluding content provided by users), features, and functionality are and will remain the exclusive property of ImageMagic and its licensors. You retain full ownership of the images you upload and process.</p>

            <h2 className="text-2xl font-semibold pt-4">4. Disclaimer</h2>
            <p>Our service is provided "as is." ImageMagic and its suppliers and licensors hereby disclaim all warranties of any kind, express or implied, including, without limitation, the warranties of merchantability, fitness for a particular purpose and non-infringement.</p>

            <h2 className="text-2xl font-semibold pt-4">5. Limitation of Liability</h2>
            <p>In no event will ImageMagic, or its suppliers or licensors, be liable with respect to any subject matter of this agreement under any contract, negligence, strict liability or other legal or equitable theory for any special, incidental or consequential damages.</p>

            <h2 className="text-2xl font-semibold pt-4">6. Changes to Terms</h2>
            <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of any changes by posting the new Terms on this site.</p>
        </CardContent>
      </Card>
    </div>
  );
}
