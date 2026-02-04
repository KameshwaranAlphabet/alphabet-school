
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Star } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const sports = [
    { name: "Football", icon: "https://lottie.host/e2b6a22f-d8f9-4a47-8a4f-563d7e59f425/L8q3qEaBqH.lottie" },
    { name: "Basketball", icon: "https://lottie.host/7e979213-91c6-4e59-bd9a-a53b5168579e/FjN51R5hVg.lottie" },
    { name: "Table Tennis", icon: "https://lottie.host/93297a7a-5946-4c8d-a417-84c4240409a4/OqA445qOk1.lottie" },
    { name: "Chess", icon: "https://lottie.host/575e9821-3957-4148-8422-424f8d227b87/vBLD4XyYq0.lottie" },
];

const galleryImages = [
    { src: "https://picsum.photos/seed/sports-day-1/600/400", hint: "students march past" },
    { src: "https://picsum.photos/seed/sports-day-2/600/400", hint: "running race finish" },
    { src: "https://picsum.photos/seed/sports-day-3/600/400", hint: "team celebrating victory" },
    { src: "https://picsum.photos/seed/sports-day-4/600/400", hint: "students cheering crowd" },
    { src: "https://picsum.photos/seed/sports-day-5/600/400", hint: "tug of war" },
    { src: "https://picsum.photos/seed/sports-day-6/600/400", hint: "award ceremony" },
];

export default function SportsContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2FSports.jpg?alt=media&token=4caa34cf-30df-4c0f-aa0a-a82fd673d872", hint: "students playing sports collage" };
    const title = "Sports";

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
                        src={heroImage.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={heroImage.hint}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Celebration of Teamwork, Endurance, and Spirit</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                From the sharp serves of table tennis and quiet intensity of Chess, to the fierce tackles on the football field and the steady rhythm of basketball on court — the Interhouse Sports competitions are a celebration of teamwork, endurance, and spirit. Every match has its own pulse — moments of quiet focus, sudden bursts of energy, and the kind of determination that only comes from playing for something bigger than yourself.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Arena of Champions</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                            {sports.map((sport, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl shadow-md h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                                        <div className="w-24 h-24">
                                            <DotLottieReact src={sport.icon} loop autoplay />
                                        </div>
                                        <h3 className="font-semibold text-lg mt-3 text-foreground">{sport.name}</h3>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    <AnimateOnScroll>
                        <section className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                           <Star className="h-12 w-12 text-accent mx-auto mb-4" />
                           <p className="text-xl font-serif italic text-foreground max-w-3xl mx-auto">
                                Wins are celebrated, losses are learned from, and through it all, one thing stands out — the pride of playing with heart and the unshakable bond of house spirit.
                           </p>
                        </section>
                    </AnimateOnScroll>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Gallery of Action</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 75} className={index === 0 || index === 5 ? "col-span-2 md:col-span-1" : ""}>
                                    <motion.div 
                                        className="relative aspect-video rounded-xl overflow-hidden shadow-lg group"
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 768px) 50vw, 33vw"
                                            className="object-cover"
                                            data-ai-hint={image.hint}
                                        />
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
