

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, CheckCircle, Star, Users, ArrowRight } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { motion } from 'framer-motion';

const stats = [
    {
        value: "100%",
        label: "Diploma Award Rate",
        description: "Every student in the Class of 2025 was awarded the full IB Diploma."
    },
    {
        value: "42/45",
        label: "Top Score",
        description: "Achieving a world-class score, placing our student among the top IB learners globally."
    },
    {
        value: "45+",
        label: "University Offers",
        description: "Our graduates have been accepted into prestigious universities across the globe."
    }
];

const affiliationLogos = [
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand1.webp?alt=media&token=5c20652c-a5f4-405d-88b0-445932e3ca85",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand2.webp?alt=media&token=4ba64d01-4b67-4ace-a203-a0f52897a851",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand3.webp?alt=media&token=eb24b13a-c9bb-4410-b22a-30bd2d48c88f",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand4.webp?alt=media&token=da65e2d7-aec6-4eb6-b443-a20b358f576b",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand5.webp?alt=media&token=5d96d7f3-42fc-4182-a757-4f4f3b9bbd5b",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand6.webp?alt=media&token=b85184a4-e90e-4bfb-bcca-030ceeb32a93",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand7.webp?alt=media&token=d885e634-179a-41db-a1b7-e787152bf9da",
    "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%2Fbrand8.webp?alt=media&token=896d184a-84df-4d95-8db3-0189898c11dc"
];

export default function IbResultsAndUniversityPlacementsContent() {
    const { ibResultsHero } = placeholderImages;
    const title = "IB Results & University Placements";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FUniversity%20and%20Beyond%2FIB%20Results%20%26%20University%20Placements%20(1).jpg?alt=media&token=3d7932ae-aa0e-42c8-ac47-c8e71bcdc0bd"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"academic success"}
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

                    {/* Stats Section */}
                    <AnimateOnScroll>
                        <section className="relative bg-card rounded-2xl shadow-lg p-8 md:p-12 border overflow-hidden">
                             <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-2xl"></div>
                             <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-accent/10 rounded-full blur-2xl"></div>
                             <div className="relative z-10">
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Class of 2025: A Testament to Excellence</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                    {stats.map((stat, index) => (
                                        <AnimateOnScroll key={index} delay={index * 100}>
                                            <div className="flex flex-col items-center">
                                                <h3 className="text-5xl md:text-6xl font-bold text-accent tracking-tighter">{stat.value}</h3>
                                                <p className="text-lg font-semibold text-foreground mt-2">{stat.label}</p>
                                                <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">{stat.description}</p>
                                            </div>
                                        </AnimateOnScroll>
                                    ))}
                                </div>
                             </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Main Content Section */}
                    <AnimateOnScroll>
                         <section className="text-center max-w-4xl mx-auto">
                            <h2 className="text-3xl font-headline font-bold text-primary mb-4">More Than Just a Score</h2>
                            <div className="text-muted-foreground leading-relaxed space-y-4">
                                <p>
                                    These results represent far more than numbers—they are the culmination of countless hours of inquiry, reflection, problem-solving, and personal growth. They demonstrate the grit and grace with which our students navigated two years of rigorous IB expectations, all while contributing meaningfully to school and community life.
                                </p>
                                <p>
                                    We extend our heartfelt gratitude to our inspiring educators and supportive parents, whose partnership was invaluable in this journey.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Affiliations Marquee */}
                    <section className="py-12 w-full">
                        <AnimateOnScroll className="text-center mb-12">
                           <h2 className="text-3xl font-headline font-bold text-primary">Our Global Affiliations</h2>
                           <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                Our graduates are recognized by leading universities and organizations worldwide.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center max-w-5xl mx-auto">
                           {affiliationLogos.map((logo, index) => (
                               <AnimateOnScroll key={index} delay={index * 75}>
                                   <div className="relative h-20 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                       <Image src={logo} alt={`Affiliation Logo ${index+1}`} fill sizes="20vw" className="object-contain" />
                                   </div>
                               </AnimateOnScroll>
                           ))}
                        </div>
                    </section>


                    {/* Acknowledgement Section */}
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col items-center justify-center gap-6">
                           <Users className="h-12 w-12 text-accent mx-auto mb-4" />
                           <h3 className="text-2xl font-bold text-primary">A Community Effort</h3>
                           <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                                The success of our students is a testament to the collaborative spirit of our entire school community.
                           </p>
                           <Button asChild size="lg" className="glass-cta">
                               <Link href="/university-and-beyond/alumni">Meet Our Alumni <ArrowRight className="ml-2 h-5 w-5" /></Link>
                           </Button>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
