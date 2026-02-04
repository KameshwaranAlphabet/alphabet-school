"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookOpen, Lightbulb, Search, Sparkles, Video, Camera, Users, Milestone } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const processSteps = [
    {
        icon: Lightbulb,
        title: "Find a Passion",
        description: "Students choose a topic that genuinely excites and challenges them, making the project a personal and meaningful endeavor."
    },
    {
        icon: Search,
        title: "Plan & Research",
        description: "With a mentor's guidance, students develop a clear plan, conduct independent research, and document their journey."
    },
    {
        icon: Sparkles,
        title: "Create a Product",
        description: "The research culminates in a tangible product or outcome—from a documentary film to a coded app or a work of art."
    },
    {
        icon: BookOpen,
        title: "Reflect & Report",
        description: "Students write a formal report detailing their process, challenges, and learning, which is submitted to the IB for assessment."
    }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPersonal%20Project%2FProjects1.jpg?alt=media&token=6074441e-1c90-47ca-b002-70c7ac355a5e", hint: placeholderImages.personalProjectGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPersonal%20Project%2FProjects2.jpg?alt=media&token=886d4799-5b22-445f-a189-21198138b6e6", hint: placeholderImages.personalProjectGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPersonal%20Project%2FProjects3.jpg?alt=media&token=f146ae55-5b70-4c9e-a8af-dfa08e5fffef", hint: placeholderImages.personalProjectGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPersonal%20Project%2FProjects4.jpg?alt=media&token=3666dea3-f201-4516-adb2-141548d41d71", hint: placeholderImages.personalProjectGallery4.hint },
];

export default function PersonalProjectContent() {
    const { personalProjectHero, personalProjectShowcase } = placeholderImages;
    const title = "Personal Project";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FPersonal%20Project%20(2).jpg?alt=media&token=6ba2d19d-e6f3-49d8-8991-56e10b8748d7"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"independent research"}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Journey of Passion and Discovery</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                In Grades 9 and 10, students embark on the Personal Project, a self-directed journey where they explore a topic that reflects their passions and creativity. This long-term project is a cornerstone of the MYP, culminating in a product and a formal report submitted to the IB.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Process Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Four Stages of the Project</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {processSteps.map((step, index) => (
                                <AnimateOnScroll key={step.title} delay={index * 150}>
                                    <div className="bg-card p-6 text-center rounded-2xl shadow-lg border-b-4 border-accent h-full">
                                        <div className="inline-block bg-accent/10 p-4 rounded-full mb-4">
                                            <step.icon className="h-8 w-8 text-accent" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                                        <p className="text-sm text-muted-foreground">{step.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* The Exhibition */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FPersonal%20Project%2FProject%20Exhibition.jpg?alt=media&token=42f40bed-de9f-43c9-b762-16b1b9e40e05"}
                                    alt="Students presenting their projects at an exhibition"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={personalProjectShowcase.hint}
                                />
                            </div>
                             <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">The Personal Project Exhibition</h2>
                                <p className="text-muted-foreground mb-6 leading-relaxed">
                                    Alongside the formal report, students participate in an Exhibition where they present their work to the school community. This platform allows them to share their process, outcomes, and insights, building confidence, communication skills, and a sense of accomplishment.
                                </p>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1"><Users className="h-5 w-5 text-primary"/></div>
                                        <p className="text-muted-foreground text-sm"><strong className="text-foreground font-semibold">Community Engagement:</strong> Students share their passion and learning with peers, teachers, and parents.</p>
                                    </li>
                                     <li className="flex items-start gap-4">
                                        <div className="bg-primary/10 p-2 rounded-full mt-1"><Milestone className="h-5 w-5 text-primary"/></div>
                                        <p className="text-muted-foreground text-sm"><strong className="text-foreground font-semibold">Celebrating Achievement:</strong> A powerful conclusion to months of hard work and dedication.</p>
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Gallery & Video Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Explore Past Projects</h2>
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
                                <Camera className="mr-2" /> Watch Project Videos (Coming Soon)
                            </Button>
                        </AnimateOnScroll>
                    </section>
                </div>
            </div>
        </div>
    );
}
