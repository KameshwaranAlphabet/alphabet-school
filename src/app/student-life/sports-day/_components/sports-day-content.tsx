
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Shield, Trophy, Users } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"


const corePillars = [
    {
        icon: Shield,
        title: "Identity & Belonging",
        description: "The marchpast is a statement of identity, courage, and belonging.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FIdentity%20%26%20Belonging.jpeg?alt=media&token=06b9cd7a-b705-4776-b4ae-47a8b55efdf5",
        imageHint: "students marching in house colors"
    },
    {
        icon: Award,
        title: "Personal Triumph",
        description: "Every finish line marks effort, resilience, growth, and joy.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FPersonal%20Triumph.jpeg?alt=media&token=c53b8f82-ce11-418a-9163-1bf370409920",
        imageHint: "student celebrating personal win"
    },
    {
        icon: Users,
        title: "Collective Energy",
        description: "The roar of the crowd, the encouragement between peers, and the pride in giving your absolute best.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FCollective%20Energy.jpeg?alt=media&token=01187cc2-44ed-4fc5-921c-9eeedea9820e",
        imageHint: "team huddled together cheering"
    },
]

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FSports-Gallery1.jpeg?alt=media&token=d51d7ebe-c73d-477f-8983-5b6966911a3f", hint: "students running race" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FSports-Gallery2.jpeg?alt=media&token=0b17dee2-1075-4c28-a061-1032ab05bb33", hint: "high jump action shot" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FSports-Gallery3.jpeg?alt=media&token=b8002307-8ebb-492a-ae37-5dfd5830078b", hint: "tug of war intense" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSports%20Day%2FSports-Gallery4.jpeg?alt=media&token=a2925855-e69f-40af-bccd-c571925f4fc1", hint: "students on podium" },
];

export default function SportsDayContent() {
    const { sportsDayHero } = placeholderImages;
    const title = "Sports Day";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FInter-house%20Competitions%20(1).jpg?alt=media&token=5e054dcf-8b91-4a07-aaf9-7ebbbad75e68"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"athletic event"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Philosophy in Motion</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Sports day at aLphabet is more than games - it is a celebration of energy, spirit, and sheer human determination. From the first drumbeat of the marchpast to the final sprint on the track, the day pulses with life, excitement, and ambition. Every drill, every race, every cheer ignites a sense of unity, pride, and healthy competition that resonates across the entire school.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section className="space-y-16">
                        <AnimateOnScroll className="text-center">
                             <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Core of Sports Day</h2>
                        </AnimateOnScroll>
                        {corePillars.map((pillar, index) => (
                            <AnimateOnScroll key={pillar.title}>
                                <div className="grid md:grid-cols-2 gap-8 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image src={pillar.image} alt={pillar.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" data-ai-hint={pillar.imageHint} />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <div className="inline-flex items-center gap-4 mb-4">
                                             <div className="bg-accent/10 p-3 rounded-full">
                                                <pillar.icon className="h-8 w-8 text-accent" />
                                             </div>
                                            <h3 className="text-2xl font-bold text-foreground">{pillar.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground">{pillar.description}</p>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </section>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Gallery of Champions</h2>
                        </AnimateOnScroll>
                        <AnimateOnScroll>
                           <Carousel
                                plugins={[Autoplay({ delay: 3000, stopOnInteraction: true })]}
                                className="w-full max-w-5xl mx-auto"
                                opts={{ loop: true }}
                            >
                                <CarouselContent>
                                    {galleryImages.map((image, index) => (
                                        <CarouselItem key={index} className="md:basis-1/2">
                                            <div className="p-1">
                                                <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.hint}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="object-cover"
                                                        data-ai-hint={image.hint}
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="hidden sm:flex" />
                                <CarouselNext className="hidden sm:flex" />
                            </Carousel>
                        </AnimateOnScroll>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Trophy className="h-12 w-12 text-accent mx-auto mb-4" />
                            <p className="text-xl italic text-foreground max-w-3xl mx-auto">
                                Here, every participant is a champion, and every moment leaves an imprint of determination, joy, and possibility.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
