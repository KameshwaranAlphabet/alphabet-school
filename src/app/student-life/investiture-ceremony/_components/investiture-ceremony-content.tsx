
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Shield, Handshake } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInvestiture%20Ceremony%2FMoments%20of%20Pride2.webp?alt=media&token=d56f2a43-6f9d-4fb1-a94e-fe704d412ca1", hint: placeholderImages.investitureGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInvestiture%20Ceremony%2FMoments%20of%20Pride3.webp?alt=media&token=1ddd3ae4-e1cd-40c2-9283-dd08c2c5bfc2", hint: placeholderImages.investitureGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInvestiture%20Ceremony%2FMoments%20of%20Pride4.webp?alt=media&token=6ed1eb37-516a-4758-98d6-729d23caed6c", hint: placeholderImages.investitureGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInvestiture%20Ceremony%2FMoments%20of%20Pride1.webp?alt=media&token=9ecef28c-4007-48c2-9bdb-7fdda55f7c08", hint: placeholderImages.investitureGallery4.hint },
];

export default function InvestitureCeremonyContent() {
    const { investitureHero } = placeholderImages;
    const title = "Investiture Ceremony";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FInvestiture%20Ceremony.jpg?alt=media&token=38bc8537-69c5-4aae-ada3-32560635ebef"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"student leadership"}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Celebration of Leadership & Responsibility</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                The annual Investiture Ceremony is a defining moment—raw, proud, and alive with purpose. On this day, student leaders step forward to take the reins of their houses and key roles within the school - not for glory, but to serve, inspire, and make a difference. Every oath taken, every badge pinned, carries the weight of responsibility and the promise of integrity.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Core Message Section */}
                     <AnimateOnScroll>
                        <section className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                                <Award className="h-10 w-10 text-accent mx-auto mb-3" />
                                <h3 className="font-semibold text-lg text-primary">Courage in Action</h3>
                                <p className="text-sm text-muted-foreground mt-1">A celebration of young leaders rising to challenges and committing to lead with heart.</p>
                            </div>
                            <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                                <Shield className="h-10 w-10 text-accent mx-auto mb-3" />
                                <h3 className="font-semibold text-lg text-primary">Integrity & Purpose</h3>
                                <p className="text-sm text-muted-foreground mt-1">Leadership is not a title—it's a responsibility to shape the community with vision.</p>
                            </div>
                            <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                                <Handshake className="h-10 w-10 text-accent mx-auto mb-3" />
                                <h3 className="font-semibold text-lg text-primary">A Call to Serve</h3>
                                <p className="text-sm text-muted-foreground mt-1">aLphabet encourages student leaders to stand up for what matters, today and always.</p>
                            </div>
                        </section>
                     </AnimateOnScroll>


                    {/* Gallery Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Moments of Pride</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-80 w-full rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.hint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <p className="text-xl font-serif italic text-foreground max-w-3xl mx-auto">
                                The energy is always electric, filled with pride, hope, and the undeniable sense that something extraordinary is unfolding. Here, leadership is not a title—it is a responsibility, a choice, and a call to shape the school and community with vision and purpose.
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
