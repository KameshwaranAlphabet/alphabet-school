

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Languages, Globe, Users, BrainCircuit, Mic, MessageCircle } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const pypFeatures = [
    { icon: Languages, title: "Sustained Focus", description: "Students choose between Hindi, Tamil, and French in Grade 1 and continue with it throughout PYP to build fluency and confidence." },
    { icon: Globe, title: "Intercultural Awareness", description: "Learning a language allows students to see the world through multiple lenses, fostering empathy and respect." },
    { icon: Users, title: "Meaningful Connections", description: "Develops the ability to connect meaningfully with diverse communities." },
];

const mypFeatures = [
    { icon: BrainCircuit, title: "Cognitive Flexibility", description: "Students can switch languages in MYP (Hindi, Spanish, French), strengthening problem-solving and innovation skills." },
    { icon: MessageCircle, title: "Local Connection", description: "All students learn Tamil for listening and speaking, helping them connect with the local culture and community." },
    { icon: Mic, title: "Global Engagement", description: "Learning international languages allows students to engage with global issues with confidence and purpose." },
];

export default function LanguagesContent() {
    const { languagesHero, languagesPYP, languagesMYP } = placeholderImages;
    const title = "Languages";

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
                        src={languagesHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={languagesHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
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

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Cornerstone of the IB Curriculum</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Language acquisition shapes how students communicate, understand the world, and engage with diverse communities. At aLphabet, we emphasize not only proficiency but also the broader skills of communication, critical thinking, and cultural empathy.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* PYP Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={languagesPYP.src}
                                    alt="Primary school students in a language class"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={languagesPYP.hint}
                                />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-primary mb-6">Language in the PYP</h3>
                                <div className="space-y-6">
                                    {pypFeatures.map(feature => (
                                        <div key={feature.title} className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full mt-1">
                                                <feature.icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground">{feature.title}</h4>
                                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                           
                        </section>
                    </AnimateOnScroll>
                    
                    {/* MYP Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={languagesMYP.src}
                                    alt="Middle school students in a language class"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={languagesMYP.hint}
                                />
                            </div>
                             <div>
                                <h3 className="text-2xl font-bold text-primary mb-6">Language in the MYP</h3>
                                <div className="space-y-6">
                                    {mypFeatures.map(feature => (
                                        <div key={feature.title} className="flex items-start gap-4">
                                            <div className="bg-primary/10 p-3 rounded-full mt-1">
                                                <feature.icon className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground">{feature.title}</h4>
                                                <p className="text-sm text-muted-foreground">{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Closing Section */}
                     <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Globe className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Preparing Globally-Minded Learners</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Through this approach, we prepare students to thrive as confident, reflective, and empathetic communicators in an interconnected world.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
