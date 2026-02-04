

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookHeart, HandHelping, PlayCircle, Users, Milestone, Globe, Sparkles, Paintbrush, Heart, Star } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

const casStrands = [
    {
        title: "Creativity",
        description: "Engaging in the arts and other experiences that stretch imagination and problem-solving, helping students think differently and express themselves in different ways.",
        icon: Paintbrush,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(DP)%2FCreativity.jpg?alt=media&token=b5976698-1e14-4623-bc85-c1f9cd528bc2",
        imageHint: placeholderImages.casCreativity.hint
    },
    {
        title: "Activity",
        description: "Pursuing physical challenges that build resilience, well-being, and a balanced lifestyle, complementing academic learning with energy and focus.",
        icon: Heart,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(DP)%2FActivity.jpg?alt=media&token=38acc6e7-042f-4acf-b175-3ffe67cd2fa4",
        imageHint: placeholderImages.casActivity.hint
    },
    {
        title: "Service",
        description: "Participating in voluntary initiatives that make a difference - fostering empathy, respect, and understanding, while ensuring the dignity and rights of everyone involved.",
        icon: HandHelping,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(DP)%2FService.jpg?alt=media&token=f8796247-527c-4077-9302-211b5fb12ca7",
        imageHint: placeholderImages.casService.hint
    }
];

const exampleProjects = [
    { title: "Art for Social Change", description: "Using creative expression to raise awareness about important social issues." },
    { title: "Charity Marathon", description: "Organizing and participating in runs to raise funds for local causes." },
    { title: "Community Garden", description: "Creating green spaces and promoting sustainable food practices within the community." },
    { title: "Language Tutoring", description: "Volunteering to teach language skills to underprivileged children." },
]

export default function CasDpContent() {
    const { casHero } = placeholderImages;
    const title = "Service as Action (DP)";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20DP.jpg?alt=media&token=3809eaf1-062b-4741-9dad-81e5f37da712"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"dp cas"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <div>
                            <p className="text-lg text-accent font-semibold drop-shadow-md">The aLphabet Difference</p>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title}
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Learning moves beyond the classroom as students in the DP engage in creative, physical, and service-oriented projects that make a real impact. Creativity, Activity, Service (CAS) is one of the three essential elements that every student must complete as part of the DP. Whether it’s artistic expression, athletic challenges, or social impact work at local, national, or global levels. Students don’t just learn about the world — they actively contribute to it.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* CAS Strands Section */}
                    <section className="space-y-16">
                         <AnimateOnScroll className="text-center">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Three Strands of CAS</h2>
                        </AnimateOnScroll>
                        {casStrands.map((strand, index) => (
                             <AnimateOnScroll key={strand.title}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={strand.image}
                                            alt={strand.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={strand.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <strand.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{strand.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{strand.description}</p>
                                    </div>
                                </div>
                             </AnimateOnScroll>
                        ))}
                    </section>

                    {/* Example Projects Section */}
                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Dynamic Projects, Real Impact</h2>
                                <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                    Our students have led a variety of inspiring CAS projects, including:
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                                {exampleProjects.map((project, index) => (
                                    <Card key={index} className="p-6 flex items-start gap-4 bg-card shadow-sm hover:shadow-md transition-shadow border-l-4 border-accent">
                                        <div className="bg-accent/10 p-3 rounded-full mt-1">
                                            <Star className="h-5 w-5 text-accent"/>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground">{project.title}</h3>
                                            <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>
                    

                     {/* Closing Note */}
                     <AnimateOnScroll>
                        <div className="text-center max-w-3xl mx-auto">
                            <p className="text-lg text-muted-foreground leading-relaxed italic">
                                "Each student has a different starting point, and therefore different goals and needs, but for many their CAS activities include experiences that are profound and life-changing."
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
    
