"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BrainCircuit, Users, BookOpen, Sparkles, Video, Camera, Languages, FlaskConical, Landmark, Scale, Lightbulb } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const keyQuestions = [
    {
        icon: Lightbulb,
        question: "What counts as good evidence for a claim?"
    },
    {
        icon: Scale,
        question: "Are some types of knowledge more open to interpretation?"
    },
    {
        icon: Users,
        question: "How do our perspectives and biases shape our understanding?"
    },
];

const areasOfKnowledge = [
    { name: "History", icon: Landmark },
    { name: "Sciences", icon: FlaskConical },
    { name: "Mathematics", icon: BrainCircuit },
    { name: "The Arts", icon: Sparkles },
    { name: "Language", icon: Languages },
    { name: "Politics", icon: Users },
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FTOK%2FTOK%20Exhibition2.webp?alt=media&token=e917dc75-0235-4615-bdac-752ef1b5a9eb", hint: placeholderImages.tokGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FTOK%2FTOK%20Exhibition3.webp?alt=media&token=5a584014-200d-41f2-9ea8-397d3414cb70", hint: placeholderImages.tokGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FTOK%2FTOK%20Exhibition4.webp?alt=media&token=33d8341f-4e63-420b-927d-971f7e59d15a", hint: placeholderImages.tokGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FTOK%2FTok%20Exhibition1.webp?alt=media&token=89d83c61-aed7-4cc7-a31c-db8ad24d96b5", hint: placeholderImages.tokGallery4.hint },
];

export default function TokContent() {
    const { tokHero, tokExhibition } = placeholderImages;
    const title = "Theory of Knowledge (TOK)";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FTheory%20of%20Knowledge%20(TOK).jpg?alt=media&token=f20be479-4d41-40ad-8827-d74559369378"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"critical thinking"}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Theory of Knowledge (TOK) – Understanding How We Know
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                TOK encourages students to think critically about knowledge across subjects like science, history, and the arts, asking deep questions about evidence and truth. It builds reflection and open-mindedness, culminating in a TOK Exhibition that connects learning to real-life perspectives.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Key Questions Section */}
                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {keyQuestions.map((item, index) => (
                                <AnimateOnScroll key={index} delay={index * 150}>
                                    <div className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-block bg-accent/10 p-4 rounded-full mb-4">
                                            <item.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <p className="text-lg font-semibold text-foreground italic">"{item.question}"</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* Areas of Knowledge Section */}
                     <AnimateOnScroll>
                        <section className="text-center">
                             <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Connecting Knowledge Across Disciplines</h2>
                             <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
                                The course encourages self-reflection, critical thinking, and open-mindedness, helping students connect ideas across subjects and see the real-world relevance of knowledge in areas like:
                             </p>
                             <div className="flex flex-wrap justify-center gap-4">
                                {areasOfKnowledge.map((area, index) => (
                                    <AnimateOnScroll key={area.name} delay={index * 75}>
                                        <div className="flex items-center gap-3 bg-primary/10 text-primary font-semibold px-4 py-2 rounded-full">
                                            <area.icon className="h-5 w-5" />
                                            <span>{area.name}</span>
                                        </div>
                                    </AnimateOnScroll>
                                ))}
                             </div>
                        </section>
                    </AnimateOnScroll>


                    {/* The TOK Exhibition Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FTOK%2FTOK%20Exhibition.webp?alt=media&token=43a01b9e-414f-4b8b-b8b3-fb81d1519ab0"}
                                    alt="Students presenting at the TOK Exhibition"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={tokExhibition.hint}
                                />
                            </div>
                             <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">The TOK Exhibition</h2>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        The course culminates in the TOK Exhibition, where students showcase their understanding by exploring real-life situations through these knowledge questions. They share their insights with the school community, demonstrating how TOK shapes their perspective on the world.
                                    </p>
                                    <p>
                                       This event is a celebration of intellectual curiosity and the ability to articulate complex ideas with clarity and confidence.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Gallery & Video Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Explore TOK in Action</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-56 w-full rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.hint}
                                        />
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                        <AnimateOnScroll className="text-center">
                            <Button size="lg" disabled>
                                <Video className="mr-2" /> Watch Student Presentations (Coming Soon)
                            </Button>
                        </AnimateOnScroll>
                    </section>
                </div>
            </div>
        </div>
    );
}