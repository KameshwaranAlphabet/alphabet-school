

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Briefcase, Handshake, Users, Mic, BookOpen, FlaskConical, Palette, Building, Heart, MessageCircle, ArrowRight } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

const programComponents = [
    {
        icon: Handshake,
        title: "Mentorship",
        description: "Connect with experienced professionals who provide guidance, share insights, and help you navigate your career interests.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Internships%2FMentorship.jpg?alt=media&token=765cbb18-982f-4871-9f83-65d92630de4f",
        imageHint: placeholderImages.internshipMentorship.hint
    },
    {
        icon: Users,
        title: "Workplace Shadowing",
        description: "Spend a day observing professionals in a field of interest to gain a realistic understanding of the day-to-day responsibilities.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Internships%2FWorkplace%20Shadowing.jpg?alt=media&token=f2b815ec-4cf2-4440-b5e1-5149c07a3391",
        imageHint: placeholderImages.internshipShadowing.hint
    },
    {
        icon: Award,
        title: "Internships & Workshops",
        description: "From one-day workshops to longer summer internships and research projects, gain practical, hands-on experience.",
        image:"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Internships%2FInternships%20%26%20Workshops.jpg?alt=media&token=cb1a4309-e3f3-4143-88b8-0e4e5b1ac810",
        imageHint: placeholderImages.internshipWorkshop.hint
    }
];

const fields = [
    { name: "STEM", icon: FlaskConical },
    { name: "Entrepreneurship", icon: Briefcase },
    { name: "The Arts", icon: Palette },
    { name: "Social Impact", icon: Heart },
    { name: "Real Estate", icon: Building },
    { name: "Hospitality", icon: MessageCircle }
];

export default function StudentInternshipsContent() {
    const title = "Student Internships";
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FStudent%20Internships.jpg?alt=media&token=9a9eb0a9-1654-416d-bd8f-c99208377ffb", hint: "students in a professional setting" };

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
                                The World is the Ultimate Classroom
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Our Parent-Led Internship, Mentorship & Shadowing Program empowers Grades 9–12 students to explore real-world careers, gain hands-on experience, and discover their passions.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {programComponents.map((component, index) => (
                                <AnimateOnScroll key={component.title} delay={index * 150}>
                                    <div className="relative rounded-2xl shadow-lg overflow-hidden h-96 group">
                                        <Image
                                            src={component.image}
                                            alt={component.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            data-ai-hint={component.imageHint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm">
                                                    <component.icon className="h-6 w-6 text-white" />
                                                </div>
                                                <h3 className="text-2xl font-bold drop-shadow-md">{component.title}</h3>
                                            </div>
                                            <p className="text-sm text-white/90 drop-shadow-sm max-w-md">{component.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <section className="text-center">
                            <h2 className="text-3xl font-headline font-bold text-primary mb-4">Fields of Opportunity</h2>
                            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                                Students gain real-world experience and mentorship in diverse fields, turning ambition into action.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                {fields.map((field, index) => (
                                    <AnimateOnScroll key={field.name} delay={index * 100}>
                                        <div className="flex items-center gap-3 bg-card p-3 rounded-full shadow-sm border">
                                            <div className="bg-accent/10 text-accent p-2 rounded-full">
                                                <field.icon className="h-5 w-5" />
                                            </div>
                                            <span className="font-semibold text-foreground text-sm">{field.name}</span>
                                        </div>
                                    </AnimateOnScroll>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <h3 className="text-2xl font-bold text-primary">A Partnership for the Future</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                This program builds confidence, sparks curiosity, and prepares students for higher education and future careers, demonstrating the power of our community in shaping the leaders of tomorrow.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
