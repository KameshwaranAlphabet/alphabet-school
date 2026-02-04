"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LogIn, Megaphone } from "lucide-react";
import Head from 'next/head';
import { useIsMobile } from "@/hooks/use-mobile";

const TopBar = () => (
    <div className="bg-primary text-white">
      <div className="w-full h-12 flex items-center justify-center lg:justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-hidden whitespace-nowrap text-white">
          <Megaphone className="h-5 w-5 flex-shrink-0" />
          <span className="text-sm font-medium hidden sm:inline">Latest Update:</span>
          <Link href="/enrollment/process" className="text-sm text-white underline hover:text-white/80 transition-colors truncate">
            Admissions Open for 2026–27
          </Link>
        </div>
        
        <div className="hidden xl:flex items-center gap-2 text-sm font-medium text-white">
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white font-semibold" asChild>
            <Link href="/getting-involved">Getting Involved</Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white font-semibold" asChild>
            <Link href="/come-work-with-us">Come work with us</Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white font-semibold" asChild>
            <Link href="/blogDetails">Blog</Link>
          </Button>
           <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white font-semibold" asChild>
            <Link href="/university-and-beyond/alumni">Alumni</Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white font-semibold" asChild>
            <Link href="/contact-us">Contact Us</Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white" asChild>
            <Link href="https://myschoolone.com/alphabet" target="_blank" rel="noopener noreferrer">
               LMS Login
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white" asChild>
            <Link href="/login">
              <LogIn className="mr-2 h-4 w-4" />
              Admin Login
            </Link>
          </Button>
        </div>
      </div>
    </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useIsMobile();
  const pathname = usePathname();
  
  const isAdminPage = pathname.startsWith('/admin') || pathname === '/login' || pathname === '/signup';

  const whiteLogoSrc = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20Logo%20Dark%20Mode.png?alt=media&token=2e4a89ee-0de5-4b85-aef6-58e62294b536";
  const blackLogoSrc = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20logo%20Light%20mode.png?alt=media&token=6ccaa056-9f98-4b3f-bbc5-06d2ab11a191";
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = !isScrolled && !isAdminPage;

  const headerStyles = cn(
    "transition-colors duration-150",
    {
      'bg-transparent text-white': isTransparent,
      'bg-white/80 backdrop-blur-xl shadow-lg text-black': !isTransparent
    }
  );
  
  const logoSrc = isTransparent ? whiteLogoSrc : blackLogoSrc;
  
  // Preload logos
  const Logos = () => (
    <Head>
      <link rel="preload" href={whiteLogoSrc} as="image" />
      <link rel="preload" href={blackLogoSrc} as="image" />
    </Head>
  );

  if (isAdminPage) {
    return (
        <header className="sticky top-0 z-50">
             <div className="bg-white/80 backdrop-blur-xl shadow-lg text-black">
                <div className="h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 w-full">
                  <Link href="/" className="relative w-40 h-12">
                    <Image
                      src={blackLogoSrc}
                      alt="aLphabet International School Logo"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain"
                      priority
                    />
                  </Link>
                 </div>
            </div>
        </header>
    )
  }
  
  const showTopBar = !isMobile;

  return (
    <>
      <Logos />
      <header className="sticky top-0 z-50">
          {showTopBar && (
            <div className={cn(
              "transition-transform duration-300 ease-in-out",
              { "-translate-y-full": isScrolled && !isMobile }
            )}>
              <TopBar />
            </div>
          )}
          <div className={cn(
              "absolute left-0 w-full transition-all duration-300 ease-in-out",
              { 'top-0': isScrolled || isMobile, 'top-12': !isScrolled && !isMobile }
          )}>
              <div className={headerStyles}>
                  <div className="h-28 flex items-center justify-between px-4 sm:px-6 lg:px-8 w-full">
                    <div className="flex-1 flex justify-start">
                      <Link href="/" className="relative w-32 sm:w-40 h-12">
                        <Image
                          src={logoSrc}
                          alt="aLphabet International School Logo"
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain"
                          priority
                        />
                      </Link>
                    </div>
                    
                    <div className="hidden xl:flex items-center justify-center flex-auto">
                      <DesktopNav />
                    </div>

                    <div className="flex-1 flex items-center justify-end gap-2 sm:gap-4">
                      <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold px-4 sm:px-6 py-2 text-xs sm:text-sm hidden sm:inline-flex rounded-full shadow-lg">
                        <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer">Apply Now</Link>
                      </Button>
                      <div className="xl:hidden">
                        <MobileNav />
                      </div>
                    </div>
                  </div>
              </div>
          </div>
      </header>
    </>
  );
};

export default Header;
