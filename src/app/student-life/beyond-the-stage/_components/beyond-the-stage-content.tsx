
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Drama, Sparkles, Music, Mic, Heart, Star, Quote } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from '@/components/ui/card';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FBeyond%20the%20Stage%2FMoments%20of%20Expression.JPG?alt=media&token=8cc23446-7421-4100-bb77-ffb3e93c8b6f", hint: placeholderImages.beyondTheStageGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FBeyond%20the%20Stage%2FMoments%20of%20Expression2.JPG?alt=media&token=34ff5f93-e244-49b6-98e3-1bc656afa413", hint: placeholderImages.beyondTheStageGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FBeyond%20the%20Stage%2FMoments%20of%20Expression3.JPG?alt=media&token=c9ecacb9-a39c-4f6b-adb9-50f59939f9c0", hint: placeholderImages.beyondTheStageGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FBeyond%20the%20Stage%2FMoments%20of%20Expression4.JPG?alt=media&token=d333dac1-563f-4a55-af38-1326c3154808", hint: placeholderImages.beyondTheStageGallery4.hint },
];

const performanceHighlights = [
    {
        title: "Festivals & Celebrations",
        description: "During festivals, students bring their learning and creativity to life, taking the stage to sing, dance, and deliver speeches that reflect both their understanding and their celebration of the occasion.",
        icon: Sparkles,
        color: "bg-orange-500/10",
        iconColor: "text-orange-500"
    },
    {
        title: "Grade 5 PYP Exhibition",
        description: "The PYPx offers theatre, music, and public speaking opportunities, giving students a platform to showcase their research and ideas with confidence.",
        icon: Mic,
        color: "bg-blue-500/10",
        iconColor: "text-blue-500"
    },
    {
        title: "School Events & Ceremonies",
        description: "From choir presentations and instrument showcases to dances at formal ceremonies, we provide constant spaces for musical and physical expression.",
        icon: Music,
        color: "bg-purple-500/10",
        iconColor: "text-purple-500"
    }
];

export default function BeyondTheStageContent() {
    const { beyondTheStageHero } = placeholderImages;
    const title = "Beyond the Stage";
    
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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FBeyond%20the%20Stage%20(1).jpg?alt=media&token=185f157b-9b68-4ea7-ab1a-2633386b5d73"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"stage lighting"}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-32">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-8">Performing Arts: An Integral Part of Learning</h2>
                            <div className="text-lg text-muted-foreground leading-relaxed space-y-6">
                                <p>
                                    Performing Arts are an integral part of learning, giving students opportunities to express creativity through music, dance, theatre, and public speaking across school events and exhibitions. These experiences build confidence, cultural appreciation, and meaningful connection within the school community.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Highlights Grid */}
                    <section className="grid md:grid-cols-3 gap-8">
                        {performanceHighlights.map((item, index) => (
                            <AnimateOnScroll key={item.title} delay={index * 150}>
                                <Card className="h-full border-none shadow-xl bg-card hover:shadow-2xl transition-all duration-300 group">
                                    <CardContent className="p-8 flex flex-col items-center text-center">
                                        <div className={`p-4 rounded-2xl mb-6 transition-transform duration-300 group-hover:scale-110 ${item.color}`}>
                                            <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                                        </div>
                                        <h3 className="text-xl font-bold text-primary mb-4">{item.title}</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                                    </CardContent>
                                </Card>
                            </AnimateOnScroll>
                        ))}
                    </section>
                    
                    {/* The Experience Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center bg-primary/5 rounded-3xl p-8 md:p-16">
                            <div className="relative h-80 md:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                                <Image 
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FBeyond%20the%20Stage%2FPlatforms%20for%20Growth.JPG?alt=media&token=f13c2326-7675-4f7d-b6c2-4a38a3c8ec41"
                                    alt="Student performance"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="space-y-6">
                                <div className="flex items-center gap-3">
                                    <Star className="text-accent fill-accent h-6 w-6" />
                                    <h2 className="text-3xl font-headline font-bold text-primary">Platforms for Growth</h2>
                                </div>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    The Grade 5 PYP Exhibition offers theatre, music, and public speaking opportunities, giving students a platform to showcase ideas with confidence. Beyond these, various school events provide spaces for music, dance, and performance, from choir presentations and instrument showcases to dances at ceremonies.
                                </p>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    At every level, students are encouraged to express themselves, take risks, and shine through the performing arts, building character that extends far beyond the stage.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Gallery Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                           <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Moments of Expression</h2>
                           <div className="mt-4 h-1 w-24 bg-accent mx-auto"></div>
                       </AnimateOnScroll>
                       <AnimateOnScroll>
                            <Carousel
                                plugins={[plugin.current]}
                                opts={{
                                    align: "start",
                                    loop: true,
                                }}
                                onMouseEnter={plugin.current.stop}
                                onMouseLeave={plugin.current.play}
                                className="w-full max-w-5xl mx-auto"
                            >
                                <CarouselContent className="-ml-4">
                                    {galleryImages.map((image, index) => (
                                        <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                            <div className="p-1">
                                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg group">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.hint}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                        data-ai-hint={image.hint}
                                                    />
                                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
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

                    {/* Quote/Closing Section */}
                    <AnimateOnScroll>
                        <div className="text-center max-w-3xl mx-auto">
                            <Quote className="h-12 w-12 text-accent/20 mx-auto mb-6" />
                            <p className="text-2xl md:text-3xl font-serif italic text-foreground leading-relaxed">
                                "At AIS, we don't just teach the arts; we celebrate the courage it takes to share one's unique voice with the world."
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
