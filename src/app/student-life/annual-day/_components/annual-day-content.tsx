"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Clapperboard, Drama, Mic, Music, Sparkles } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import Link from 'next/link';

const annualDayGallery = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FThe%20Greatest%20Showman.webp?alt=media&token=6f6726a6-faad-47a5-9abf-90687fb0626c", hint: placeholderImages.annualDayGallery1.hint, title: "The Greatest Showman" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FMamma%20Mia.webp?alt=media&token=8f96c487-a94f-42c6-9286-952b1564f221", hint: placeholderImages.annualDayGallery2.hint, title: "Mamma Mia" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FThe%20Sound%20of%20Music.webp?alt=media&token=f5588a20-ef4a-4cab-83d4-ef616d5ebb9a", hint: placeholderImages.annualDayGallery3.hint, title: "The Sound of Music" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAnnual%20Day%2FStage%20Performance.webp?alt=media&token=92060b7a-3e7a-40f5-9c63-a58706a29174", hint: placeholderImages.annualDayGallery4.hint, title: "Stage Performance" },
];

export default function AnnualDayContent() {
    const { annualDayHero } = placeholderImages;
    const title = "Annual Day";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FAnnual%20Day%20(1).jpg?alt=media&token=1fde4bbd-952a-419b-9e47-deafefd3e2a0"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={'school concert'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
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
                                The Performing arts are the pulse of the human spirit—they teach us to feel deeply, express boldly, and connect authentically. On stage, in music, dance, or theatre, students discover courage they didn’t know they had, the power of their own voice, and the strength to stand before the world and be seen. It is where creativity meets discipline, emotion meets action, and every failure becomes a lesson in resilience. Performing arts don’t just shape performers—they shape human beings.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">A World of Wonder on Stage</h3>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        Step into a world where imagination leaps off the stage, voices soar, and every moment sparkles with creativity—this is Annual Day at aLphabet! From electrifying dance performances to soul-stirring music, and from breathtaking theatrical productions to awe-inspiring ensembles, the event captures the very heartbeat of our school’s artistic spirit.
                                    </p>
                                    <p>
                                        Productions like The Sound of Music, The Greatest Showman, and Mamma Mia have transformed the stage into worlds of wonder, showcasing our students’ dedication, flair, and boundless energy. Each performance is a fusion of discipline, teamwork, and raw talent, leaving the audience mesmerized and inspired.
                                    </p>
                                </div>
                            </div>
                            <Link href="https://www.youtube.com/channel/UCwyivjWX13OIbN35IFBpKuw" target="_blank" rel="noopener noreferrer" className="relative h-96 rounded-2xl overflow-hidden shadow-xl group">
                                <Image
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Annual%20Day%2Fextra%20Image%2FSKP01471-min.JPG?alt=media&token=f5d26439-65d6-4799-888c-2fef9601d659"
                                    alt="Students performing on stage"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    data-ai-hint="students on stage"
                                />
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Showcase of Talent & Teamwork</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {annualDayGallery.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 transition-opacity duration-300"></div>
                                        <div className="absolute bottom-0 left-0 p-4 text-white">
                                            <h3 className="font-bold text-lg drop-shadow-md">{image.title}</h3>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}