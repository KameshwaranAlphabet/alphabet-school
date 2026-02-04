"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { HeartHandshake, Shield, Sparkles, Languages, Users, Home } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const supportStrategies = [
    {
        icon: Home,
        title: "Connection to Home Language",
        description: "We encourage students to maintain a strong connection to their mother tongue, as it provides a solid foundation for acquiring new languages."
    },
    {
        icon: Sparkles,
        title: "Growth Mindset",
        description: "Fostering a positive attitude where challenges are seen as opportunities to learn and grow, building resilience and confidence."
    },
    {
        icon: Users,
        title: "Teacher & Parent Communication",
        description: "Open and frequent communication between teachers and parents ensures a consistent support system for the student."
    },
    {
        icon: Shield,
        title: "IB Learner Profile",
        description: "We help students embrace the IB attributes, becoming caring, principled, and open-minded communicators."
    }
];

export default function PypEslContent() {
    const { pypEslHero, pypEslInclusion } = placeholderImages;
    const title = "ESL in the Primary Years Programme";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FESL%20in%20the%20PYP%20Header.jpg?alt=media&token=a6e73a0e-4345-4fab-886d-4097d4eec831"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={""}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                ESL in the PYP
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Every Voice Belongs Here</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                With the right support, ESL (English as a Second Language) learners thrive in the IB—and their global journeys are just beginning. Supporting ESL learners through transition means helping them stay connected to their home language, maintain a growth mindset, communicate with teachers early, and embrace their IB learner profile.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Support Strategies Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Support Strategies</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {supportStrategies.map((strategy, index) => (
                                <AnimateOnScroll key={strategy.title} delay={index * 150}>
                                    <div className="bg-card p-6 text-center rounded-2xl shadow-lg border-b-4 border-accent h-full">
                                        <div className="inline-block bg-accent/10 p-4 rounded-full mb-4">
                                            <strategy.icon className="h-8 w-8 text-accent" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{strategy.title}</h3>
                                        <p className="text-sm text-muted-foreground">{strategy.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* Inclusive Classroom Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FESL%20in%20the%20PYP%2FESL%201%20(1).jpg?alt=media&token=62d1ba1c-814b-4b75-815b-9e316c20e9b5"}
                                    alt="Inclusive classroom environment"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={pypEslInclusion.hint}
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">Learning in an Inclusive Classroom</h2>
                                <div className="text-muted-foreground space-y-4 leading-relaxed">
                                    <p>
                                      In the IB, ESL learning takes place in inclusive, inquiry-driven classrooms with a concept-based, flexible curriculum. Students experience full integration with their peers while developing confidence, identity, and communication skills—where every learner’s voice truly belongs.
                                    </p>
                                    <p>
                                        This approach ensures that language acquisition happens naturally within the context of engaging, meaningful projects and collaborations.
                                    </p>
                                </div>
                            </div>
                           
                        </section>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Languages className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">A Journey of Confidence</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Our goal is to empower every student to become a confident communicator and an active participant in our global community.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
