
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles, ShoppingCart, Mic, Palette, ArrowRight } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
    { src: placeholderImages.carnivalGallery1.src, hint: placeholderImages.carnivalGallery1.hint },
    { src: placeholderImages.carnivalGallery2.src, hint: placeholderImages.carnivalGallery2.hint },
    { src: placeholderImages.carnivalGallery3.src, hint: placeholderImages.carnivalGallery3.hint },
    { src: placeholderImages.carnivalGallery4.src, hint: placeholderImages.carnivalGallery4.hint },
];

export default function CarnivalContent() {
    const { carnivalHero } = placeholderImages;
    const title = "Carnival";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0 overflow-hidden z-10">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={carnivalHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={carnivalHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">A Festival of Community & Creativity</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The aLphabet carnival brings together artists, entrepreneurs, business owners, and the community for a day of fun, creativity, and entertainment. The school transforms into a buzzing hub of activity, featuring innovative stalls, engaging workshops, interactive games, captivating art & performances, culinary delights and more. The event is a dynamic showcase of community, creativity and celebration, where every corner pulses with excitement, laughter, connection, and unforgettable moments.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Gallery Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Moments from the Carnival</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.hint}
                                        />
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* Call to Action Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-primary">Get Involved!</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    Get in touch with us if you would like to participate in our upcoming carnivals or get involved in some way!
                                </p>
                           </div>
                            <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                               <Link href="/contact-us">Contact Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}

    