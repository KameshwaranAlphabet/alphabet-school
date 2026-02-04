"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Map, Shield, Sparkles, Users, Mountain, Anchor, Globe } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const tripHighlights = [
    {
        icon: Globe,
        title: "Cultural Immersion",
        description: "Engage with history, art, and local traditions in diverse global settings."
    },
    {
        icon: Sparkles,
        title: "Personal Growth",
        description: "Develop independence, resilience, and adaptability by navigating new environments."
    },
    {
        icon: Users,
        title: "Lasting Bonds",
        description: "Shared adventures and challenges create strong friendships and unforgettable memories."
    }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FMYP%20Adventures%2FEducational_trips.jpg?alt=media&token=14285aae-4bfe-4a00-82e3-7e5343d3c54c", hint: placeholderImages.journeysEgypt.hint, location: "Egypt" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FMYP%20Adventures%2FManali.jpeg?alt=media&token=bcd141c4-d506-42cb-9c4d-636923b44314", hint: placeholderImages.journeysOoty.hint, location: "Ooty" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FMYP%20Adventures%2Fkochi.jpg?alt=media&token=6646b126-3f3e-4606-9170-2e8535db68a8", hint: placeholderImages.journeysKochi.hint, location: "Kochi" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FMYP%20Adventures%2Footy%20(1).jpeg?alt=media&token=1f45c5f1-59a8-4bb3-b0f8-6248060de388", hint: placeholderImages.journeysHimalayas.hint, location: "Himalayas" },
];

export default function MiddleAndHighSchoolJourneysContent() {
    const { middleHighSchoolJourneysHero } = placeholderImages;
    const title = "Middle & High School Journeys";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FMiddle%20%26%20High%20School%20Journeys%20(1).jpg?alt=media&token=7d2e28d5-8c7c-4139-a34a-c6cf4f975885"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"secondary field trip"}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Learning Without Borders</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                For our Middle and High School students, excursions are immersive journeys that take learning far beyond the classroom. From exploring the ancient wonders of Egypt to the misty hills of Ooty, the vibrant backwaters of Kochi, or the breathtaking heights of the Himalayas, these trips offer experiences that challenge perspectives and spark curiosity.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {tripHighlights.map((highlight, index) => (
                                <AnimateOnScroll key={highlight.title} delay={index * 150}>
                                    <Card className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                            <highlight.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{highlight.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow">{highlight.description}</p>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Gallery of Global Experiences</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                            <h3 className="text-white text-lg font-bold drop-shadow-md">{image.location}</h3>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Map className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Journeys That Shape Futures</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Students engage with history, culture, and nature firsthand, developing independence, teamwork, and a deeper understanding of the world. Each journey is not just a learning opportunity but a chance to create lasting memories and strengthen bonds with peers.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
