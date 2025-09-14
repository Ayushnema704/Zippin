'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ZippinLogo } from '@/components/zippin-logo';
import { Button } from '@/components/ui/button';
import { AlignJustify } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from '../theme-toggle';

const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'FAQ', href: '#faq' },
];

export function LandingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="mr-6">
            <ZippinLogo />
          </Link>
          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login/teacher">Teacher Login</Link>
            </Button>
            <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/login/student">Get Started</Link>
            </Button>
          </div>
        </div>
        
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <AlignJustify />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between border-b pb-4">
                    <Link href="/" onClick={() => setIsMenuOpen(false)}>
                        <ZippinLogo />
                    </Link>
                    <ThemeToggle />
                </div>
                <nav className="flex flex-col gap-4 mt-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>
                <div className="mt-auto border-t pt-6 flex flex-col gap-4">
                    <Button variant="outline" asChild>
                        <Link href="/login/teacher" onClick={() => setIsMenuOpen(false)}>Teacher Login</Link>
                    </Button>
                    <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/login/student" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
                    </Button>
                </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
