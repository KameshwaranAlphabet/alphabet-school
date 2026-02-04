

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Clapperboard, Sparkles } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const gallery = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Media%20Art%2FMYP%20Interhouse%20-%20film%20%26%20%20(8).JPG?alt=media&token=c23a107d-4097-4c95-bced-e4b2789851f2", hint: "student editing video" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Media%20Art%2FMYP%20Interhouse%20-%20film%20%26%20%20(3).JPG?alt=media&token=49d4870f-4222-41ed-a45c-5e4e53021e9d", hint: "student with camera" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Media%20Art%2FGrade%2010%20media%20arts%20brainstorming%20(7).jpg?alt=media&token=58ef3c03-a2f6-4fb6-a71f-ce461d70d70f", hint: "animation on screen" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Media%20Art%2FGrade%2011%20film%20-casablanca%20(11).jpg?alt=media&token=a5a8694c-b057-4535-a977-a13f74135299", hint: "students podcasting" },
];

export default function MediaArtContent() {
    const { mediaArtHero } = placeholderImages;
    const title = "Media Art";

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
                        src={mediaArtHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10 object-center"
                        priority
                        data-ai-hint={mediaArtHero.hint}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Storytelling in the Digital Age</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Media Art at aLphabet empowers students to become creators and critical thinkers in a digital world. Through filmmaking, animation, graphic design, and interactive media, students learn to tell compelling stories, express their unique perspectives, and engage with contemporary issues.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Fusion of Creativity and Technology</h2>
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
                            <h3 className="text-2xl font-bold text-primary">Developing Digital Fluency</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Our Media Art program equips students with the technical skills and creative vision to navigate and shape the media landscape of the future, fostering a new generation of digital storytellers.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
