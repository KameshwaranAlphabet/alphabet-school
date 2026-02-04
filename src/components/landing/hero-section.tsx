"use client";

import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const videoUrl = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Hero%20Video%2FHero%20Section%20Video%20opt.mp4?alt=media&token=f18ee95b-565d-4d7e-8239-eb531eda125c";
    const faviconUrl = "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/alphabet%20favicon.png?alt=media&token=5fbf5a05-3ba8-4cfa-b68d-7635f2a5b42f";

    useEffect(() => {
        const video = document.createElement('video');
        video.src = videoUrl;
        video.oncanplaythrough = () => {
            setIsVideoLoaded(true);
        };
        video.load();
    }, [videoUrl]);

    const scrollToContent = () => {
        const welcomeSection = document.getElementById('welcome-section');
        if (welcomeSection) {
            const headerOffset = 96; // Height of the sticky header
            const elementPosition = welcomeSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
            window.scrollTo({
              top: offsetPosition,
              behavior: "smooth"
            });
        }
    }

    return (
        <section className="relative w-full overflow-hidden h-[106vh]">
            <AnimatePresence>
                {!isVideoLoaded && (
                    <motion.div
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.0 }}
                        className="absolute inset-0 z-20 flex items-center justify-center bg-background"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 1.5,
                                ease: "easeInOut",
                                repeat: Infinity,
                            }}
                        >
                            <Image
                                src={faviconUrl}
                                alt="aLphabet School Loading..."
                                width={80}
                                height={80}
                                priority
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <video
                src={videoUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto object-cover -translate-x-1/2 -translate-y-1/2 z-10 transition-opacity duration-1000"
                style={{ opacity: isVideoLoaded ? 1 : 0 }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
            
            <div className="relative z-20 h-full flex flex-col items-start justify-end text-left pb-36 md:pb-40 p-8 md:p-16">
                <AnimatePresence>
                 {isVideoLoaded && (
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="font-headline text-2xl sm:text-3xl md:text-5xl font-semibold leading-tight text-white max-w-3xl"
                        style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.7), 2px 2px 4px rgba(0,0,0,0.5)' }}
                    >
                        “aLphabet does not just prepare students for the future. We help them create it.”
                    </motion.p>
                 )}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {isVideoLoaded && (
                    <motion.button 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                        onClick={scrollToContent}
                        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white animate-bounce hidden md:block"
                        aria-label="Scroll down"
                    >
                        <ChevronDown className="h-10 w-10" />
                    </motion.button>
                )}
            </AnimatePresence>
        </section>
    );
}
