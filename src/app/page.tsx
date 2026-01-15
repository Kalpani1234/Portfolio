'use client';

import { Button, Footer } from '@/components/ui';
import { Mail, FileText } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <main className="min-h-screen flex flex-col bg-background">
        <section className="container mx-auto px-4 pt-32 pb-18 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center gap-12 max-w-4xl mx-auto">
            <div className="shrink-0">
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <Image
                  src="/nethma.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="flex-1 text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                Nethma Kalpani
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
                Demonstrator
              </p>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Advancing the frontiers of Artificial Intelligence, Machine
                Learning, and Human-Computer Interaction through innovative
                research and collaborative excellence.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="mailto:kalpani4lk@gmail.com" target="_blank">
                  <Button size="lg" className="gap-2 cursor-pointer">
                    <Mail className="w-4 h-4" />
                    Get in Touch
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Download CV
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </>
  );
}
