import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  return (
    <div className="container max-w-4xl mx-auto py-12 md:py-20 px-4">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Get In Touch</CardTitle>
          <CardDescription>We'd love to hear from you. Here's how you can reach us.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8 pt-6">
          <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
            <Mail className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email Us</h3>
            <p className="text-muted-foreground mb-4">For support, feedback, or inquiries.</p>
            <a href="mailto:contact@imagemagic.com" className="font-medium text-primary hover:underline">
              contact@imagemagic.com
            </a>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
            <Phone className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <p className="text-muted-foreground mb-4">For urgent matters.</p>
            <a href="tel:+1234567890" className="font-medium text-primary hover:underline">
              +1 (234) 567-890
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
