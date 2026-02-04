"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Clapperboard, Drama, Mic, Music, Sparkles } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';

const gallery = [
    { 
        src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FThe%20Greatest%20Showman.webp?alt=media&token=6f6726a6-faad-47a5-9abf-90687fb0626c", 
        hint: "student theatrical performance" 
    },
    { 
        src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FMamma%20Mia.webp?alt=media&token=8f96c487-a94f-42c6-9286-952b1564f221", 
        hint: "dance performance on stage" 
    },
    { 
        src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FThe%20Sound%20of%20Music.webp?alt=media&token=f5588a20-ef4a-4cab-83d4-ef616d5ebb9a", 
        hint: "choir singing together" 
    },
    { 
        src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FStage%20Performance.webp?alt=media&token=92060b7a-3e7a-40f5-9c63-a58706a29174", 
        hint: "dramatic scene on stage" 
    },
];


export default function PerformingArtsContent() {
    const annualDayHero = placeholderImages.annualDayHero || { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FAnnual%20Day%20(1).jpg?alt=media&token=1fde4bbd-952a-419b-9e47-deafefd3e2a0", hint: "theatre stage" };
    const title = "Performing Arts";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={annualDayHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10 object-center"
                        priority
                        data-ai-hint={annualDayHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title}
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-serif italic text-primary mb-6">The Pulse of the Human Spirit</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The Performing arts are the pulse of the human spirit—they teach us to feel deeply, express boldly, and connect authentically. On stage, in music, dance, or theatre, students discover courage they didn’t know they had, the power of their own voice, and the strength to stand before the world and be seen. It is where creativity meets discipline, emotion meets action, and every failure becomes a lesson in resilience. Performing arts don’t just shape performers—they shape human beings, giving them confidence, empathy, and the unshakable belief that they can leave a mark, both on stage and in life.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Showcase of Talent &amp; Teamwork</h2>
                        </AnimateOnScroll>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {gallery.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <motion.div 
                                        whileHover={{ scale: 1.05 }}
                                        className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg group"
                                    >
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 flex items-end p-4">
                                        </div>
                                    </motion.div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
