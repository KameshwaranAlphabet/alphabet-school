"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Map, Shield, Sparkles, Users } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"


const tripHighlights = [
    {
        icon: Shield,
        title: "Safety First",
        description: "Every trip is carefully planned and supervised by our dedicated faculty to ensure a safe learning environment."
    },
    {
        icon: Sparkles,
        title: "Hands-On Learning",
        description: "Students engage directly with history, science, and culture, turning concepts into tangible experiences."
    },
    {
        icon: Users,
        title: "Building Friendships",
        description: "Shared adventures create lasting bonds and teach valuable teamwork and social skills."
    }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Adventures%2FGallery1.jpeg?alt=media&token=baf92389-41a5-4943-b5a4-f37a29dc69c3", hint: placeholderImages.primaryAdventuresGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Adventures%2FGallery2.jpg?alt=media&token=64915494-f0de-4757-8f86-7da6c8347918", hint: placeholderImages.primaryAdventuresGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Adventures%2FGallery3.jpg?alt=media&token=681e8f75-2184-4f33-9d3f-4ef218320507", hint: placeholderImages.primaryAdventuresGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Adventures%2FGallery4.jpeg?alt=media&token=69c11bf6-2aca-4807-b2fe-8b65a055a611", hint: placeholderImages.primaryAdventuresGallery4.hint },
];

export default function PrimarySchoolAdventuresContent() {
    const { primaryAdventuresHero } = placeholderImages;
    const title = "Primary School Adventures";
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    );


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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FPrimary%20School%20Adventures%20(1).jpg?alt=media&token=baf96c88-8e21-44cf-97ac-90d6738ae015"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"primary excursion"}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Bringing Learning to Life</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Our Primary school field trips and excursions bring learning to life beyond the classroom, with students exploring a wide range of places - from museums and planetariums to marine parks, heritage sites, and cities like Mysore and Pondicherry for the older primary school students. Guided by our dedicated faculty, every trip is carefully planned to ensure safety, while fostering curiosity, hands-on learning and teamwork. Beyond this, these excursions create moments of shared discovery, laughter and friendship, helping students forge lasting bonds while connecting classroom learning to the world around them. Every trip becomes an engaging, educational and memorable adventure.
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
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Gallery of Adventures</h2>
                        </AnimateOnScroll>
                         <AnimateOnScroll>
                           <Carousel
                                plugins={[plugin.current]}
                                className="w-full max-w-5xl mx-auto"
                                onMouseEnter={plugin.current.stop}
                                onMouseLeave={plugin.current.play}
                                opts={{
                                    align: "start",
                                    loop: true,
                                }}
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
                            <Map className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Ready for the Next Journey?</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                As students grow, their adventures expand. Explore the exciting trips and journeys our older students embark on.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
