

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Briefcase, Handshake, Users, Mic, BookOpen, FlaskConical, Palette, Building, Heart, MessageCircle, ArrowRight } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function InternshipsSummerSchoolContent() {
    const title = "Internships & Summer School";
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FUniversity%20and%20Beyond%2FInternships%20%26%20Summer%20School%20(1).jpg?alt=media&token=df260897-5946-45c4-8659-e49c39b21093", hint: "students in a professional setting" };

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[105vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={heroImage.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={heroImage.hint}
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

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Bridge the Gap Between Classroom and Career
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                At aLphabet, we believe in learning by doing. Our internship and summer school programs are designed to provide students with invaluable real-world experience, helping them explore their passions and prepare for the future.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <AnimateOnScroll>
                         <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                                <Image src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FInternships%20%26%20Summer%2FInternships%20%26%20Workshops.webp?alt=media&token=d58b4c59-f872-40ac-b3fb-b044fd05aa90" alt="Student Internships" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" data-ai-hint="student in office"/>
                            </div>
                             <div>
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Student Internship Program</h3>
                                <p className="text-muted-foreground mb-6">
                                    Our Parent-Led Internship Program offers students in Grades 9-12 opportunities for mentorship, workplace shadowing, and hands-on projects across diverse fields like STEM, entrepreneurship, and the arts.
                                </p>
                                <Button asChild>
                                    <Link href="/the-alphabet-difference/student-internships">Learn About Internships <ArrowRight className="ml-2 h-4 w-4"/></Link>
                                </Button>
                             </div>
                        </div>
                    </AnimateOnScroll>

                     <AnimateOnScroll>
                         <div className="grid md:grid-cols-2 gap-8 items-center">
                             <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg md:order-last">
                                <Image src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FInternships%20%26%20Summer%2FSummer%20Camp.webp?alt=media&token=483f3a49-8c36-40c5-aa7d-3407d5900294" alt="Summer School" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" data-ai-hint="children playing summer"/>
                            </div>
                             <div>
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Summer School Adventures</h3>
                                <p className="text-muted-foreground mb-6">
                                    Our summer camps for younger learners are packed with fun, creativity, and discovery. Children engage in music, art, creative play, and hands-on activities, making for an unforgettable summer adventure.
                                </p>
                                <Button asChild>
                                    <Link href="/student-life/summer-camps">Explore Summer Camps <ArrowRight className="ml-2 h-4 w-4"/></Link>
                                </Button>
                             </div>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
