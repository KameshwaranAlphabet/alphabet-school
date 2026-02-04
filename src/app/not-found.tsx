'use client';

import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();
  const lastSegment = pathname.split('/').filter(Boolean).pop() || pathname;
  
  const formattedTitle = lastSegment
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    
  const title = "Page Not Found";
  const heroImage = { src: "https://picsum.photos/seed/404-hero/1920/1080", hint: "confused robot abstract" };

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/');
    }, 5000); // 5-second delay before redirecting

    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, [router]);

  return (
    <div className="bg-background text-foreground -mt-[96px]">
      {/* Hero Section */}
      <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
        <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
        >
            <Image
              src={heroImage.src}
              alt={title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={heroImage.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
                <div className="flex items-center gap-4">
                    <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                    <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                        {title}
                    </h1>
                </div>
            </div>
        </motion.div>
      </section>

      <main className="relative z-10 bg-background flex flex-col items-center justify-center text-center p-4 py-16">
        <div className="w-60 h-60">
          <DotLottieReact
            src="https://lottie.host/cd57f690-4472-4d63-b1af-b701ee3a43e7/Jjm0qgk4rw.lottie"
            loop
            autoplay
          />
        </div>
        <h2 className="text-3xl font-bold text-primary mt-8">Oops! Page not found.</h2>
        <p className="text-muted-foreground mt-4 max-w-md">
          The page you are looking for does not exist. You will be automatically redirected to the home page shortly.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back Home Now
          </Link>
        </Button>
      </main>
    </div>
  );
}
