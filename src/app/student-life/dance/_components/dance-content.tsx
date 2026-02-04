
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Clapperboard, Drama, Mic, Music, Sparkles } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const gallery = [
    { src: "https://picsum.photos/seed/dance-gallery-1/800/600", hint: "students classical dance" },
    { src: "https://picsum.photos/seed/dance-gallery-2/800/600", hint: "students hip hop dance" },
    { src: "https://picsum.photos/seed/dance-gallery-3/800/600", hint: "group dance performance" },
    { src: "https://picsum.photos/seed/dance-gallery-4/800/600", hint: "student solo dance" },
];

export default function DanceContent() {
    const { danceHero } = placeholderImages;
    const title = "Dance";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[110vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={danceHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={danceHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto sm:px-6 lg:px-8 pb-24">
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Movement as a Language</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Dance at aLphabet is a vibrant and essential part of our curriculum, offering students a powerful medium for expression, storytelling, and cultural understanding. Through movement, students develop discipline, confidence, and a deeper connection to their emotions and creativity.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Showcase of Grace &amp; Energy</h2>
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
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Nurturing Passion and Performance</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                From classical forms to contemporary styles, our dance program provides students with opportunities to perform at various school events, including Annual Day and festival celebrations, allowing them to showcase their talent and hard work.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}

    