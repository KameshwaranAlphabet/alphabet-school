
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Heart, Users, Award } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const pillars = [
    {
        icon: Heart,
        title: "Empathy & Understanding",
        description: "Our approach starts with empathy, seeking to understand each child's unique strengths and challenges.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FInclusive%20Support%2FCollaborative%20Partnership.jpg?alt=media&token=1e50a679-f00c-4608-9f2d-043d2fec709e",
        imageHint: placeholderImages.inclusiveSupportPillar1,
    },
    {
        icon: Users,
        title: "Collaborative Partnership",
        description: "We work hand-in-hand with families and specialists to create a consistent and effective support system.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FInclusive%20Support%2FEmpathy.jpg?alt=media&token=ea4832c7-faa4-498a-a93f-4eaa591ea32d",
        imageHint: placeholderImages.inclusiveSupportPillar2,
    },
    {
        icon: Award,
        title: "Empowerment & Independence",
        description: "Our goal is to build confidence and provide students with the strategies they need to succeed independently.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FInclusive%20Support%2FEmpowerment%20%26%20Independence.jpg?alt=media&token=057b844c-6bba-4f1d-8761-e4323d1e88d9",
        imageHint: placeholderImages.inclusiveSupportPillar3,
    }
];

export default function InclusiveSupportContent() {
    const { inclusiveSupportHero } = placeholderImages;
    const title = "Inclusive Support";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FInclusive%20Support%20Header.jpg?alt=media&token=f2105da1-3642-4c10-9a29-14df8239f630"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={""}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Community of Care & Respect</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Every learner at aLphabet is met with understanding, respect, and care. Our inclusive support framework is designed to help students with diverse learning needs access the full breadth of school life to the greatest extent possible.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section className="space-y-16">
                        {pillars.map((pillar, index) => (
                             <AnimateOnScroll key={pillar.title} delay={index * 150}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={pillar.image}
                                            alt={pillar.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={pillar.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <pillar.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{pillar.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{pillar.description}</p>
                                    </div>
                                </div>
                             </AnimateOnScroll>
                        ))}
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <p className="text-lg font-serif italic text-foreground max-w-3xl mx-auto">
                                Guided by empathy, collaboration, and a belief in equitable opportunity, we ensure that every child feels supported, valued, and empowered to thrive as part of our school community.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
