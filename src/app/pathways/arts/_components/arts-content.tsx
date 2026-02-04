"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Video, Sparkles, Feather, BrainCircuit, Award } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"


const stages = [
    {
        title: "In the PYP",
        icon: Feather,
        description: "Creativity is nurtured through play, exploration, and inquiry, helping students discover ideas and express themselves freely.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FPY1.jpeg?alt=media&token=4c5c85f1-4fae-461a-8cb3-1a90ec369c5b",
        imageHint: placeholderImages.artsPYP.hint
    },
    {
        title: "In the MYP",
        icon: BrainCircuit,
        description: "Students engage critically with culture, identity, and design, while encouraging deeper conceptual thinking and experimentation.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2Fmyp.png?alt=media&token=428bf874-19ab-4933-8acf-042afc854dcf",
        imageHint: placeholderImages.artsMYP.hint
    },
    {
        title: "In the DP",
        icon: Award,
        description: "Learners undertake rigorous artistic investigation through portfolios, performances, and projects, demonstrating mastery, originality, and impact.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FDP.jpeg?alt=media&token=cb532bdc-eebc-479f-a864-e75897a56d7f",
        imageHint: placeholderImages.artsDP.hint
    }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FGallery%2FArts%20Gallery3.jpeg?alt=media&token=24483f15-2a56-4675-92a3-e0a23e3de943", hint: "student painting canvas" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FGallery%2FArts%20Gallery1.jpeg?alt=media&token=d5d2de65-5084-47d5-af77-9b4172d6aaf5", hint: "pottery wheel hands" },
    { src: "http://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FGallery%2FArts%20Gallery2.jpeg?alt=media&token=a07738b6-d7e3-499a-b832-4db6aa852e61", hint: "digital art tablet" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FArts%2FGallery%2FArts%20Gallery4.jpeg?alt=media&token=5d241643-7bbf-4e11-8f7e-972c93cbfdc8", hint: "students performing drama" }
];


export default function ArtsContent() {
    const title = "The Arts";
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
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FThe%20Arts%20Header.jpg?alt=media&token=70ca4e49-9988-42f4-a2db-e5ba00c65971"
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint="colorful abstract art"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title}
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Essential to Learning, Essential for Life</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                At aLphabet, we recognise that the arts are not merely optional—they are essential and central to learning, shaping how students understand, interpret, and interact with the world. The arts provide a foundation for imagination, innovation, and lifelong impact, equipping learners with the skills and mindset to thrive in a rapidly changing world.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Programme Stages Section */}
                    <section className="space-y-16">
                        {stages.map((stage, index) => (
                             <AnimateOnScroll key={stage.title} delay={index * 150}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={stage.image}
                                            alt={stage.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={stage.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <stage.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{stage.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{stage.description}</p>
                                    </div>
                                </div>
                             </AnimateOnScroll>
                        ))}
                    </section>

                     {/* Gallery Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Canvas of Creativity</h2>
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
                            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Lived, Experienced, and Celebrated</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Across all stages, the arts at aLphabet are not just taught—they are lived, experienced, and celebrated, empowering students to create, innovate, and leave their mark on the world.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
