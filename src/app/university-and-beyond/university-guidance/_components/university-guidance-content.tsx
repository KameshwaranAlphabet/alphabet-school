

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookOpen, CheckCircle, ExternalLink, GraduationCap, Shield, Users, Mail, Phone, Calendar, Search, Target, TrendingUp, HandHelping, Sparkles, Milestone } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';


const timeline = [
    {
        grade: "Grades 6–8",
        stage: "Early Awareness",
        description: "Introduction to career domains through interactive activities that build curiosity and self-awareness.",
        icon: Sparkles
    },
    {
        grade: "Grade 9",
        stage: "Exploration",
        description: "Development of study habits, goal-setting, and participation in clubs, arts, and service.",
        icon: Search
    },
    {
        grade: "Grade 10",
        stage: "Foundation",
        description: "Career research, subject selection guidance, and portfolio building.",
        icon: Target
    },
    {
        grade: "Grade 11",
        stage: "Preparation",
        description: "SAT/ACT preparation, résumé building, and focused university planning.",
        icon: TrendingUp
    },
    {
        grade: "Grade 12",
        stage: "Transition",
        description: "Application completion, scholarship guidance, and university readiness support.",
        icon: GraduationCap
    }
];

const riseOptions = [
    { title: "Option 1", acronym: "Reflect. Investigate. Shape. Excel." },
    { title: "Option 2", acronym: "Recognize. Identify. Strategize. Execute." },
]

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FUniversity%20Guidance%2FGlimpse2.webp?alt=media&token=73e2a4ed-0d86-4a4c-a2ac-c704460e6d59", hint: "student talking to university representative" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FUniversity%20Guidance%2FGlimpse3.webp?alt=media&token=8a7e6c3f-b5f2-48b9-b14e-c22685a34d05", hint: "students at university fair" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FUniversity%20Guidance%2FUniversity%20Guidance%20(1).webp?alt=media&token=68bb2153-b580-4ff9-94c5-2c43050b5119", hint: "students getting university brochures" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FUniversity%20Guidance%2FGlimpse4.webp?alt=media&token=1a9e2b3f-4452-4b6e-b2fd-1b817395d5c4", hint: "university fair gathering" },
];

export default function UniversityGuidanceContent() {
    const { universityGuidanceHero } = placeholderImages;
    const universityGuidanceIntro = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FUniversity%20Guidance%2FUniversity%20Guidance%20(1).webp?alt=media&token=68bb2153-b580-4ff9-94c5-2c43050b5119", hint: "Personalized university guidance"};
    const title = "University Guidance";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[110vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={universityGuidanceHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={universityGuidanceHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                            {title}
                        </h1>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={universityGuidanceIntro.src}
                                    alt="Personalized university guidance"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={universityGuidanceIntro.hint}
                                />
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                    A Personalized Journey to a Meaningful Future
                                </h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Career counselling is a personalized and continuous journey that begins in middle school and culminates in university placements. The program helps students explore their interests, strengths, and values while connecting them to meaningful academic and career pathways.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                     {/* The Guidance Journey Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The Guidance Journey</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">A step-by-step pathway from self-discovery to university success.</p>
                        </AnimateOnScroll>
                        
                        <div className="relative max-w-2xl mx-auto">
                            {/* Vertical line */}
                            <div className="absolute left-6 top-6 h-full w-0.5 bg-border -translate-x-1/2"></div>

                            {timeline.map((item, index) => (
                                <div key={item.stage} className="relative pl-20 pb-12">
                                    {/* Icon */}
                                    <div className="absolute left-6 top-0 w-12 h-12 -translate-x-1/2 rounded-full bg-background border-4 border-border flex items-center justify-center">
                                        <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center shadow-lg">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                    </div>
                                    {/* Content */}
                                    <AnimateOnScroll>
                                        <motion.div
                                            whileHover={{ y: -3, borderColor: 'hsl(var(--primary))' }}
                                            className="bg-card p-6 rounded-xl shadow-md border-l-4 border-accent transition-colors"
                                        >
                                            <p className="font-bold text-primary text-sm mb-1">{item.grade}</p>
                                            <h3 className="text-xl font-semibold text-foreground mb-2">{item.stage}</h3>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </motion.div>
                                    </AnimateOnScroll>
                                </div>
                            ))}
                        </div>
                    </section>


                    {/* Workshops & Family Partnership */}
                    <section className="grid md:grid-cols-2 gap-8">
                        <AnimateOnScroll>
                             <Card className="h-full bg-card shadow-lg p-8">
                                <h3 className="text-2xl font-bold text-primary mb-4">Workshops, Sessions, & Guidance</h3>
                                <p className="text-muted-foreground mb-4">Regular workshops on study skills, university planning, and essay writing ensure students are confident and prepared. Beyond academics, the program also prioritizes well-being, equipping students with resilience and life skills for the future.</p>
                                <ul className="text-sm space-y-2">
                                    <li className="flex items-center gap-2 text-muted-foreground"><CheckCircle className="w-4 h-4 text-green-500" /> One-on-one personalized meetings</li>
                                    <li className="flex items-center gap-2 text-muted-foreground"><CheckCircle className="w-4 h-4 text-green-500" /> Regular workshops and parent sessions</li>
                                </ul>
                            </Card>
                        </AnimateOnScroll>
                        <AnimateOnScroll delay={150}>
                             <Card className="h-full bg-card shadow-lg p-8">
                                <h3 className="text-2xl font-bold text-primary mb-4">A Partnership with Families</h3>
                                <p className="text-muted-foreground">Families are integral partners in this journey. We invite parents to participate in workshops, counselling sessions, and meetings to foster collaboration and ensure every student has a strong support system at home and school.</p>
                            </Card>
                        </AnimateOnScroll>
                    </section>

                    {/* RISE Initiative Section */}
                    <AnimateOnScroll>
                        <motion.section 
                            className="relative bg-card p-8 md:p-12 rounded-2xl shadow-lg border overflow-hidden transition-all"
                            whileHover={{ y: -5, shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"}}
                        >
                           <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
                           <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-accent/10 rounded-full blur-2xl"></div>
                           <div className="relative z-10 text-center">
                                <h2 className="text-3xl font-headline font-bold text-primary">Proposed Initiative: RISE Program</h2>
                                <p className="text-muted-foreground max-w-2xl mx-auto mt-2 mb-8">To make the counselling process more visible, purposeful, and empowering, we are developing the RISE program (pending approval).</p>
                               
                               <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                                   {riseOptions.map(option => (
                                       <motion.div 
                                            key={option.title} 
                                            className="bg-background/50 p-6 rounded-lg text-center backdrop-blur-sm border border-border/50 transition-all"
                                            whileHover={{ y: -5, scale: 1.02, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" , borderColor: 'hsl(var(--primary))' }}
                                        >
                                           <p className="font-semibold text-accent">{option.title}</p>
                                           <div className="mt-2 space-y-1">
                                               {option.acronym.split('. ').map(word => (
                                                  <p key={word} className="font-bold text-lg text-primary">{word}</p>
                                               ))}
                                           </div>
                                       </motion.div>
                                   ))}
                               </div>
                           </div>
                        </motion.section>
                    </AnimateOnScroll>
                    
                    {/* Gallery Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Glimpse into the Journey</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <motion.div
                                        className="relative h-64 w-full rounded-xl overflow-hidden shadow-lg group"
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                    </motion.div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>


                    {/* Contact Section */}
                    <AnimateOnScroll>
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-primary">Individual Guidance Available</h3>
                            <p className="text-muted-foreground mt-2 mb-4 max-w-lg mx-auto">
                                For personalized support, students and families can always connect with our University Guidance Counsellor.
                            </p>
                            <Button asChild variant="outline">
                                <a href="mailto:mail@alphabet.school">
                                    <Mail className="mr-2 h-4 w-4" />Carrier Counsellor
                                </a>
                            </Button>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
