import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Wand2,
  Minimize,
  Crop,
  Repeat,
  ArrowRight,
  Info,
  Mail,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const tools = [
  {
    title: 'Background Remover',
    description: 'Automatically remove the background from any image with a single click.',
    href: '/background-remover',
    icon: <Wand2 className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Image Compressor',
    description: 'Reduce image file sizes for web optimization without losing quality.',
    href: '/compress',
    icon: <Minimize className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Image Cropper',
    description: 'Crop and resize your images to the perfect dimensions with ease.',
    href: '/crop',
    icon: <Crop className="w-8 h-8 text-primary" />,
  },
  {
    title: 'Format Converter',
    description: 'Convert your images between JPG, PNG, and WEBP formats effortlessly.',
    href: '/convert',
    icon: <Repeat className="w-8 h-8 text-primary" />,
  },
];

const infoPages = [
    {
        title: 'About Us',
        description: 'Learn more about our mission and the team behind ImageMagic.',
        href: '/about',
        icon: <Info className="w-8 h-8 text-primary" />
    },
    {
        title: 'Contact Us',
        description: 'Get in touch with us for support, feedback, or inquiries.',
        href: '/contact',
        icon: <Mail className="w-8 h-8 text-primary" />
    },
    {
        title: 'Terms of Service',
        description: 'Read our terms and conditions for using our service.',
        href: '/terms',
        icon: <FileText className="w-8 h-8 text-primary" />
    },
    {
        title: 'Privacy Policy',
        description: 'Understand how we handle your data and respect your privacy.',
        href: '/privacy',
        icon: <ShieldCheck className="w-8 h-8 text-primary" />
    }
]

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              Welcome to ImageMagic
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Your all-in-one solution for quick and easy image editing.
              Powered by AI, designed for everyone.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="#tools">
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="tools" className="w-full py-20 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Our Suite of Tools
            </h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-lg">
              Powerful, intuitive tools to make your images stand out.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <Link href={tool.href} key={tool.title} className="group">
                <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="flex flex-col items-center text-center">
                    <div className="mb-4 p-4 bg-primary/10 rounded-full">
                      {tool.icon}
                    </div>
                    <CardTitle className="font-headline">{tool.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {tool.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="more-info" className="w-full py-20 md:py-24 lg:py-32 bg-card">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Learn More
            </h2>
            <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-lg">
              Information about ImageMagic, our policies, and how to contact us.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {infoPages.map((page) => (
              <Link href={page.href} key={page.title} className="group">
                <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2">
                  <CardHeader className="flex flex-col items-center text-center">
                    <div className="mb-4 p-4 bg-primary/10 rounded-full">
                      {page.icon}
                    </div>
                    <CardTitle className="font-headline">{page.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {page.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
