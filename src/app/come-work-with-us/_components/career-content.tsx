"use client";

import React, { useEffect, Suspense } from "react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from "@/components/ui/animate-on-scroll";
import { Brain, Heart, Rocket, Users, Award, BookOpen } from "lucide-react";
import { motion } from 'framer-motion';
import Script from "next/script";
import TestimonialsCarousel from './testimonials-carousel';

declare global {
    interface Window {
        Searchality?: {
            init: (config: {
                elementId: string;
                clientId: string;
                clientType: string;
                version: number;
            }) => void;
        };
    }
}

const SearchalityWidget = () => {
    const handleScriptLoad = () => {
        if (window.Searchality) {
            try {
                window.Searchality.init({
                    elementId: 'searchality-widget',
                    clientId: '68a5668402fdd6ce23871742',
                    clientType: 'school',
                    version: 2,
                });
            } catch (error) {
                console.error('Searchality widget initialization failed:', error);
            }
        }
    };

    return (
        <>
            <div id="searchality-widget" className="[&>div>div>div:nth-child(2)]:!top-auto"></div>
            <Script
                src="https://international-widget.searchality.com/main.js"
                strategy="lazyOnload"
                onLoad={handleScriptLoad}
            />
        </>
    );
};


const culturePoints = [
    {
        icon: Heart,
        title: "A Supportive Culture",
        description: "We foster a true sense of community where every member is valued."
    },
    {
        icon: Rocket,
        title: "Room for Innovation",
        description: "We encourage creative teaching methods and new ideas."
    },
    {
        icon: Brain,
        title: "Professional Growth",
        description: "We are committed to your career journey with ongoing development opportunities."
    }
];

export default function CareerContent() {
    const { careersHero, collaborativeEnv } = placeholderImages;

    return (
        <div className="-mt-[96px] min-h-screen bg-background font-body text-foreground">
            
            {/* Hero Section */}
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2FCome%20work%20with%20us%20-%202.jpg?alt=media&token=e23af0e7-b8de-4c71-8a65-6bf434d11403"
                        alt="Come work with us"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={careersHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <AnimateOnScroll>
                            <div className="flex items-center gap-4">
                                <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                    Come work with us
                                </h1>
                            </div>
                        </AnimateOnScroll>
                    </div>
                </motion.div>
            </section>

             <div className="relative z-10 bg-background">
                {/* Introduction Section */}
                <div className="py-20 sm:py-24">
                    <AnimateOnScroll className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
                       <p className="text-2xl md:text-3xl font-serif italic text-foreground">
                            “At aLphabet, our teachers are the heartbeat of everything we do. They don’t just deliver lessons; they shape journeys, ignite possibilities, and help children see the world—and themselves—differently.”
                       </p>
                    </AnimateOnScroll>
                </div>

                {/* New Philosophy Section */}
                <AnimateOnScroll>
                    <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto px-6 lg:px-8 mb-20">
                        <div>
                            <h2 className="text-3xl font-bold text-primary mb-4">Join a Community of Changemakers</h2>
                            <div className="text-muted-foreground leading-relaxed mb-8 space-y-4">
                                <p>As an IB World School, our educators live and breathe the IB philosophy. They create classrooms where knowledge is not memorized but questioned, challenged, and applied, and where every learner is empowered to take action and make a difference.</p>
                                <p>We believe in educators who are brave enough to ask questions alongside their students, humble enough to keep learning, and bold enough to nurture curiosity over compliance. Here, teaching is not a job; it is a shared adventure where every teacher, student, and parent grows together as part of a family.</p>
                                <p>If you are ready to belong to a community that values purpose over routine, connection over hierarchy, and impact over convention, come join us! At aLphabet, you won’t just teach—you’ll transform lives, starting with your own.</p>
                            </div>
                        </div>
                        <div className="relative h-80 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg">
                            <Image src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FCome%20work%20with%20us%2FCommunity.jpg?alt=media&token=356d2657-395b-4d9c-b0b0-582ad00c828c" alt="Teacher and students in a classroom" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" data-ai-hint="teacher students classroom" />
                        </div>
                    </div>
                </AnimateOnScroll>
                 
                {/* Refactored Teacher Development & Great Place to Work Sections */}
                <div className="max-w-6xl mx-auto px-6 lg:px-8 mb-20 space-y-16">
                    {/* Teacher Development */}
                    <AnimateOnScroll>
                        <div className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border">
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div className="relative h-80 rounded-xl overflow-hidden">
                                    <Image
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FCome%20work%20with%20us%2FTeacher%20Development.png?alt=media&token=9ac0abd0-c6dd-4c03-b477-3321315d8203"
                                        alt="Teacher Development"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        data-ai-hint="teacher professional development"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-primary mb-3">Teacher Development</h3>
                                    <p className="text-muted-foreground">As AI changes the way students learn, teachers play a key role in upholding academic integrity. IB educators attend different webinars to equip themselves with practical strategies, ethical guidance, and ready-to-use tools to help students navigate AI responsibly and to build consistent, meaningful messaging across the school.</p>
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>

                    {/* Great Place to Work */}
                    <AnimateOnScroll>
                        <div className="bg-card rounded-2xl shadow-lg border p-8">
                             <div className="grid md:grid-cols-3 gap-8 items-center">
                                <div className="md:col-span-1 flex justify-center">
                                    <Image
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FCome%20work%20with%20us%2FGreatPlaceToWork.png?alt=media&token=0cfa7cf7-b88a-4a89-b2c7-0e09b25b3694"
                                        alt="Great Place to Work Certified"
                                        width={150}
                                        height={180}
                                        className="object-contain"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <h3 className="text-2xl font-bold text-primary mb-3">We are a Great Place to Work-Certified™️ organization</h3>
                                    <div className="text-muted-foreground space-y-4">
                                      <p>The Great Place to Work®️ model is the world’s most researched, accepted and sustainable definition of a great workplace from an employee’s point of view. It is a comprehensive framework encompassing the overall employee experience ecosystem.</p>
                                      <p>aLphabet is recognized as Great Place to Work.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>

                {/* Testimonials Section */}
                <div className="pb-20 sm:pb-24">
                   <TestimonialsCarousel />
                </div>

                {/* Job Openings Section */}
                <div className="py-20 sm:py-24">
                    <div className="max-w-6xl mx-auto px-6 lg:px-8">
                        <AnimateOnScroll className="text-center">
                            <h2 className="text-3xl font-bold text-primary mb-2">Smart Matching Careers Portal</h2>
                            <p className="text-lg text-muted-foreground mb-12">Explore opportunities powered by Searchality's Smart Matching system.</p>
                        </AnimateOnScroll>
                        <AnimateOnScroll delay={200}>
                            <SearchalityWidget />
                        </AnimateOnScroll>
                    </div>
                </div>
            </div>
        </div>
    );
}
