
'use client';

import Link from 'next/link';
import {
  Menu,
  Image as ImageIcon,
  Wand2,
  Minimize,
  Crop,
  Repeat,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/background-remover', label: 'Background Remover', icon: <Wand2 className="h-4 w-4" /> },
  { href: '/compress', label: 'Compressor', icon: <Minimize className="h-4 w-4" /> },
  { href: '/crop', label: 'Cropper', icon: <Crop className="h-4 w-4" /> },
  { href: '/convert', label: 'Converter', icon: <Repeat className="h-4 w-4" /> },
];

const otherLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
]

export function Header() {
  const pathname = usePathname();

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
      href={href}
      className={cn(
        'transition-colors hover:text-foreground text-foreground/80',
        pathname === href && 'text-foreground'
      )}
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <ImageIcon className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              ImageMagic
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <NavLink href="/">Home</NavLink>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-foreground text-foreground/80 outline-none">
                Tools
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {navLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link href={link.href} className="flex items-center gap-2">
                        {link.icon}
                        {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {otherLinks.map(link => (
                <NavLink key={link.href} href={link.href}>{link.label}</NavLink>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden items-center">
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="p-4">
                <Link href="/" className="flex items-center space-x-2 mb-8">
                    <ImageIcon className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline">ImageMagic</span>
                </Link>
                <nav className="grid gap-4">
                    <SheetClose asChild>
                        <Link href="/" className="font-medium">Home</Link>
                    </SheetClose>
                    <h4 className="font-semibold text-sm mt-2">Tools</h4>
                    {navLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                            <Link href={link.href} className="flex items-center gap-2 text-muted-foreground">
                                {link.icon} {link.label}
                            </Link>
                        </SheetClose>
                    ))}
                    <h4 className="font-semibold text-sm mt-4">More</h4>
                    {otherLinks.map(link => (
                        <SheetClose asChild key={link.href}>
                            <Link href={link.href} className="text-muted-foreground">{link.label}</Link>
                        </SheetClose>
                    ))}
                </nav>
                </div>
            </SheetContent>
            </Sheet>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Can add search bar or other elements here */}
          </div>
          <Link href="/" className="flex items-center space-x-2 md:hidden">
            <ImageIcon className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">ImageMagic</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
