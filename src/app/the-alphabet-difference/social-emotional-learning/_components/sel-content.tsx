

"use client";

import Image from 'next/image';
import { HeartHandshake, ShieldCheck, GitCommit, HandHeart, Mountain, Scale, Users, BrainCircuit, MonitorSmartphone, Video, Camera } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import React from 'react';
import { motion } from 'framer-motion';

const focusAreas = [
    { icon: ShieldCheck, title: "Child Safety and Protection" },
    { icon: GitCommit, title: "Decision-making" },
    { icon: HandHeart, title: "Kindness and Gratitude" },
    { icon: Mountain, title: "Inner Strength, Resilience & Balance" },
    { icon: Scale, title: "Empathy" },
    { icon: Users, title: "Relationships and Communication" },
    { icon: BrainCircuit, title: "Mindfulness and Well-being" },
    { icon: MonitorSmartphone, title: "Digital Responsibility" },
];

interface ImageProps {
    src: string;
    hint: string;
}

interface SelContentProps {
    heroImage: ImageProps;
    kindnessJournalImage: ImageProps;
    kindnessClassImage: ImageProps;
}

export default function SelContent({ heroImage, kindnessJournalImage, kindnessClassImage }: SelContentProps) {
    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={heroImage.src}
                        alt="Social-Emotional Learning"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={heroImage.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                            Social-Emotional Learning
                        </h1>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <p className="text-xl md:text-2xl font-serif italic text-foreground mb-6">
                                The true measure of education is not only what a child knows, but who they become.
                            </p>
                            <div className="text-muted-foreground leading-relaxed space-y-4">
                                <p>
                                    In a world that is rapidly changing - SEL is not an “extra” - it is essential. SEL empowers our students to understand themselves deeply, navigate emotions, build empathy and form meaningful connections.
                                </p>
                                <p>
                                    It gives them resilience to face challenges with courage, the compassion to uplift others, and the wisdom to make responsible choices. By embedding SEL into every stage of learning, we are preparing children not just for academic success, but for life itself - helping them grow into confident, caring and principled human beings who will shape a better tomorrow.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Key Focus Areas Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Core Focus</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">Key areas we focus on to nurture well-rounded individuals.</p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {focusAreas.map((area, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <Card className="bg-card p-6 rounded-xl shadow-md text-center flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
                                        <div className="bg-primary/10 p-4 rounded-full">
                                            <area.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="font-semibold text-foreground text-sm md:text-base">{area.title}</h3>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* Media Section */}
                    <section className="space-y-16">
                         <AnimateOnScroll className="text-center">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">SEL in Action</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">See how our students practice kindness and empathy.</p>
                        </AnimateOnScroll>
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                           <AnimateOnScroll>
                                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                                    <Image 
                                        src={kindnessJournalImage.src}
                                        alt="Kindness Journals"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={kindnessJournalImage.hint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-6 text-white">
                                        <h3 className="text-2xl font-bold">Kindness Journals</h3>
                                        <p className="text-white/90">Grade 3 students reflecting on acts of kindness.</p>
                                    </div>
                                </div>
                           </AnimateOnScroll>
                            <AnimateOnScroll delay={100}>
                                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                                    <Image 
                                        src={kindnessClassImage.src}
                                        alt="Wednesday Kindness Classes"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={kindnessClassImage.hint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-6 text-white">
                                        <h3 className="text-2xl font-bold">Wednesday Classes</h3>
                                        <p className="text-white/90">Dedicated time for students to explore and discuss kindness.</p>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        </div>
                         <AnimateOnScroll>
                            <Card className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border-l-8 border-accent">
                                <div className="text-center">
                                    <Video className="h-12 w-12 text-accent mx-auto mb-4" />
                                    <h3 className="text-2xl font-headline font-bold text-primary mb-4">Voices of Empathy</h3>
                                    <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                                        Hear directly from our students about the science of kindness, what they've learned, and why empathy truly matters in their own words.
                                    </p>
                                    <Button size="lg" disabled>
                                        <Camera className="mr-2" /> Video Coming Soon
                                    </Button>
                                </div>
                            </Card>
                        </AnimateOnScroll>
                    </section>
                </div>
            </div>
        </div>
    );
}
