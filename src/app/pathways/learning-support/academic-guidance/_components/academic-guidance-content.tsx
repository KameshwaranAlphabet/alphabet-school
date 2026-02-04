"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Target, TrendingUp, HandHelping, Sparkles, ArrowRight } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const pillars = [
    {
        icon: Target,
        title: "Purpose & Goal Setting",
        description: "We help students identify their unique strengths and passions, guiding them to set meaningful academic and personal goals.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAcademic%20Guidance%2FCommunity%20of%20Support.webp?alt=media&token=24ef7b39-c95b-411f-8f08-4f8214af281e",
        imageHint: placeholderImages.guidancePillar1.hint
    },
    {
        icon: TrendingUp,
        title: "Growth & Progress",
        description: "Through consistent mentoring and progress tracking, we ensure each student is appropriately challenged and supported to grow.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAcademic%20Guidance%2FGrowth%20%26%20Progress.webp?alt=media&token=75f1db7b-e699-4691-8066-b78a7c5330f4",
        imageHint: placeholderImages.guidancePillar2.hint
    },
    {
        icon: HandHelping,
        title: "Community of Support",
        description: "Our entire school community—teachers, mentors, and peers—works together to inspire and motivate every learner.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAcademic%20Guidance%2FPurpose%20%26%20Goal%20Setting.webp?alt=media&token=a6454988-431e-4730-9c3a-ae63f0cb896c",
        imageHint: placeholderImages.guidancePillar3.hint
    }
];

export default function AcademicGuidanceContent() {
    const { academicGuidanceHero } = placeholderImages;
    const title = "Academic Guidance";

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
                        src={academicGuidanceHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={academicGuidanceHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Charting a Path with Purpose
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Success at aLphabet is guided by more than academics—it’s shaped by purpose, curiosity, and a drive to grow. Our academic guidance programme helps students identify their strengths, set meaningful goals, and develop the habits of lifelong learners.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Pillars Section */}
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
                    
                    {/* Closing CTA */}
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">A Journey of Confidence</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto mb-6">
                                With every step, learners gain not only the skills for academic excellence but also the confidence to chart their own path forward. Explore where our students go after aLphabet.
                            </p>
                            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                <Link href="/university-and-beyond/ib-results-and-university-placements">
                                    University Placements <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
