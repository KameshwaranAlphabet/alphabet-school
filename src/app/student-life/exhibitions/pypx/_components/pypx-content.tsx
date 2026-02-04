"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BrainCircuit, Users, BookOpen, Sparkles, Camera, Video, Globe, HandHelping } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const coreConcepts = [
    {
        icon: Globe,
        title: "Global Goals, Local Action",
        description: "Students connect with a UN Sustainable Development Goal (SDG), transforming a global issue into a personal mission."
    },
    {
        icon: BrainCircuit,
        title: "Student-Led Inquiry",
        description: "Learners take full ownership, from formulating questions and conducting research to presenting their unique findings."
    },
    {
        icon: HandHelping,
        title: "Meaningful Action",
        description: "The project encourages students to move beyond theory and take tangible steps to make a positive impact."
    }
];

const skillsDeveloped = [
    { name: "Critical Thinking" },
    { name: "Collaboration" },
    { name: "Communication" },
    { name: "Research Skills" },
    { name: "Self-Management" },
    { name: "Reflection" }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Exhibition%2FExhibitions1.jpg?alt=media&token=d74ee2b0-4a3a-4743-8cb0-2eab0ec991b7", hint: placeholderImages.pypxGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Exhibition%2FExhibitions2.jpg?alt=media&token=c98128b9-a8d4-4b6e-9578-37e57cde3e7f", hint: placeholderImages.pypxGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Exhibition%2FExhibitions3.jpg?alt=media&token=8ca776a7-8e02-4843-b5f5-f3e8955a99a6", hint: placeholderImages.pypxGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Exhibition%2FExhibitions4.jpg?alt=media&token=3b09c584-3676-4adf-bbc3-a606ab89a0be", hint: placeholderImages.pypxGallery4.hint },
];

export default function PypxContent() {
    const { pypxHero, pypxExhibit } = placeholderImages;
    const title = "PYP Exhibition";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FPYP%20Exhibition%20(PYPx).jpg?alt=media&token=54b6c9e7-5b92-47d4-be08-f3ed4dac5086"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"pyp exhibition"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title} (PYPx)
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Celebration of Learning and Action</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The PYP Exhibition is the culminating experience for Grade 5 students, marking a significant transition from the Primary Years Programme to the Middle Years Programme. It's a powerful demonstration of student agency, where learners showcase their skills, knowledge, and collaborative spirit through an in-depth inquiry into real-world issues.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Core Concepts Section */}
                    <section>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {coreConcepts.map((concept, index) => (
                                <AnimateOnScroll key={concept.title} delay={index * 150}>
                                    <div className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                            <concept.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{concept.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow">{concept.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* The Exhibition Experience Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPYP%20Exhibition%2FExhibition%20Experience.jpg?alt=media&token=65ca369a-3344-4870-a43c-ca5a1b0cb157"}
                                    alt="Students presenting their PYPx projects"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={pypxExhibit.hint}
                                />
                            </div>
                             <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">The Exhibition Experience</h2>
                                <p className="text-muted-foreground mb-8 leading-relaxed">
                                    Students present their findings to the entire school community through a variety of creative formats—from interactive displays and models to presentations and performances. This is their platform to share their journey, advocate for their cause, and inspire others.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {skillsDeveloped.map((skill, index) => (
                                        <AnimateOnScroll key={skill.name} delay={index * 50}>
                                            <div className="bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full">
                                                {skill.name}
                                            </div>
                                        </AnimateOnScroll>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Gallery & Video Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Explore Past Exhibitions</h2>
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
                                <Video className="mr-2" /> Watch Student Videos (Coming Soon)
                            </Button>
                        </AnimateOnScroll>
                    </section>

                     <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">A Foundation for the Future</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                The PYP Exhibition is more than a project; it's a rite of passage that builds confidence, responsibility, and a sense of purpose, preparing students for the challenges and opportunities of the Middle Years Programme.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
