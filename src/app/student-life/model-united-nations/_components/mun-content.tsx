
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Brain, Globe, MessageSquare, PenTool, Users } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

// Re-defining icons that might not be in lucide-react or are misnamed
const Search = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" cy="11" x2="16.65" y2="16.65"></line>
    </svg>
);

const Mic = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="23"></line>
        <line x1="8" y1="23" x2="16" y2="23"></line>
    </svg>
);

const MessagesSquare = (props: React.SVGProps<SVGSVGElement>) => (
     <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"></path>
        <path d="M18 9h2a2 2 0 0-1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path>
    </svg>
);

const skills = [
    { icon: Search, title: "Researching" },
    { icon: Mic, title: "Public Speaking" },
    { icon: MessagesSquare, title: "Debating" },
    { icon: PenTool, title: "Writing" },
    { icon: Users, title: "Teamwork" },
    { icon: Globe, title: "Cultural Empathy" },
];

const galleryImages = [
    { src: placeholderImages.munGallery1.src, hint: placeholderImages.munGallery1.hint },
    { src: placeholderImages.munGallery2.src, hint: placeholderImages.munGallery2.hint },
    { src: placeholderImages.munGallery3.src, hint: placeholderImages.munGallery3.hint },
    { src: placeholderImages.munGallery4.src, hint: placeholderImages.munGallery4.hint },
];


export default function MunContent() {
    const { munHero, munAction } = placeholderImages;
    const title = "Model United Nations (MUN)";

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
                        src={munHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={munHero.hint}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Simulation of Global Diplomacy</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                MUN (Model United Nations) is an educational and academic simulation of diplomatic decision making. During a MUN conference, students aged 12 and older learn about diplomacy, international relations, the United Nations and other international organizations.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Skills Developed Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Developing Future-Ready Skills</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                            {skills.map((skill, index) => (
                                <AnimateOnScroll key={skill.title} delay={index * 100}>
                                    <Card className="bg-card p-6 text-center shadow-md h-full flex flex-col justify-center items-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                        <div className="bg-primary/10 p-3 rounded-full mb-3">
                                            <skill.icon className="h-7 w-7 text-primary" />
                                        </div>
                                        <h3 className="text-sm font-semibold text-foreground">{skill.title}</h3>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* aLphabet on the World Stage Section */}
                    <AnimateOnScroll>
                         <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={munAction.src}
                                    alt="aLphabet delegates at a MUN conference"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={munAction.hint}
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">aLphabet on the World Stage</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Delegates from aLphabet confidently participate in prestigious MUN conferences across cities, engaging in diplomacy, debate, and collaborative problem-solving on international issues. Aligned with the IB Learner Profile, MUN helps our students grow into principled, open-minded thinkers ready to make a difference on the world stage.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Gallery Section */}
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Conference Highlights</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-64 w-full rounded-xl overflow-hidden shadow-lg group">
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
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Fostering Principled Global Citizens</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                MUN is more than a competition; it's a transformative experience that aligns perfectly with our mission to develop inquiring, knowledgeable, and caring young people.
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
