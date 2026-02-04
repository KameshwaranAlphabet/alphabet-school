
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookOpen, Dumbbell, Shield, Sparkles, Trophy, Users } from 'lucide-react';
import React from 'react';
import { IoMdPeople } from "react-icons/io";
import { IoBookSharp } from "react-icons/io5";
import { FaAward } from "react-icons/fa";
import { motion } from 'framer-motion';

const programmeStages = [
    {
        title: "In the PYP",
        icon: <IoMdPeople className="h-10 w-10 text-accent" />,
        description: "Students dive into Physical Education (PE) classes that spark a love for movement, teamwork, and fitness. These early experiences build the foundation for a lifelong connection with sport and well-being."
    },
    {
        title: "In the MYP",
        icon: <IoBookSharp className="h-10 w-10 text-accent" />,
        description: "Physical and Health Education (PHE) moves to the next level. Students not only practice skills and sports but also explore topics like nutrition and fitness, shaping a deeper understanding of a healthy, balanced life."
    },
    {
        title: "In the DP",
        icon: <FaAward className="h-10 w-10 text-accent" />,
        description: "Athletics becomes a powerful balance to academic rigor, providing a space to release energy, sharpen focus, and maintain peak body and mind. It's a stage where leadership, resilience, and self-discipline shine."
    }
];

const facilities = [
    { name: "Turf Football Field", description: "Built for speed, strategy, and team spirit.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FWorld-Class%20Facilities%2FTurf%20Football%20Field-min%20(1).webp?alt=media&token=1a13cc2a-6e0b-4202-86d2-c27c4bb4d351", hint: "football field turf" },
    { name: "Cushioned Basketball Court", description: "Designed for agility, safety, and high-level play.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FWorld-Class%20Facilities%2FBasketball-min%20(1).webp?alt=media&token=df386d58-7a6b-4ec3-9a54-2d1e3f323e27", hint: "basketball court indoor" },
    { name: "Table Tennis & Badminton", description: "More ways to stay active, compete, and discover new passions.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FWorld-Class%20Facilities%2FTable%20Tennis-min%20(1).webp?alt=media&token=eabfdd65-8216-4fd7-85c4-994f52c37ba2", hint: "table tennis action" },
];

const sportsDayGallery = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FGallery%2FAthletics-Gallery1.webp?alt=media&token=e47523fb-66b8-403d-9f53-f2cdfdef863d", hint: "students march past" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FGallery%2FAthletics-Gallery2.webp?alt=media&token=7ec172e7-1547-4357-b53d-1da307116642", hint: "running race finish" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FGallery%2FAthletics-Gallery3.webp?alt=media&token=8c0fc8b3-eb42-409d-ac9f-3f97133f52fc", hint: "team celebrating victory" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FGallery%2FAthletics-Gallery4.webp?alt=media&token=12d770d7-7ecc-4661-8ade-d6fd249a9792", hint: "students cheering crowd" },
];

export default function AthleticsContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FStudent%20Life.jpg?alt=media&token=1a3fde68-d814-492f-9271-4e7ec9ac7681", hint: "students running on track" };
    const issoImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAthletics%2FWorld-Class%20Facilities%2Fisso1.webp?alt=media&token=fe783db6-7f36-494f-b2ce-dee0bf31edc7", hint: "ISSO logo" };
    const title = "Athletics";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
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

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Athletics as a Way of Life</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                At aLphabet, athletics is where students discover what their bodies and minds are truly capable of. Energy meets purpose. Every sprint, every jump, every game is about pushing limits, finding confidence, and celebrating growth together.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {programmeStages.map((stage, index) => (
                                <AnimateOnScroll key={stage.title} delay={index * 150}>
                                    <div className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4 items-center justify-center h-20 w-20">
                                            {stage.icon}
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{stage.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow">{stage.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                         <AnimateOnScroll className="mt-12 text-center max-w-2xl mx-auto">
                            <div className="bg-primary/5 p-6 rounded-xl border border-dashed border-primary/20">
                               <Shield className="h-8 w-8 text-primary mx-auto mb-3"/>
                               <h4 className="font-semibold text-primary">Pursuing Professional Sports</h4>
                               <p className="text-sm text-muted-foreground mt-2">For students with dreams of playing at higher levels, aLphabet stands firmly behind them, offering flexibility, encouragement, and guidance to help them chase excellence beyond the school arena.</p>
                           </div>
                        </AnimateOnScroll>
                    </section>
                    
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">World-Class Facilities</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                Our school dedicates 25,000 sq. ft. to sports arenas, giving every student the chance to play, practice, and perform at their best.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {facilities.map((facility, index) => (
                                <AnimateOnScroll key={facility.name} delay={index * 100}>
                                    <div className="bg-card h-full shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left transform hover:-translate-y-1 rounded-lg">
                                        <div className="relative h-56 w-full">
                                            <Image
                                              src={facility.image}
                                              alt={facility.name}
                                              fill
                                              sizes="(max-width: 768px) 100vw, 33vw"
                                              className="object-cover"
                                              data-ai-hint={facility.hint}
                                            />
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-semibold text-foreground mb-2">{facility.name}</h3>
                                            <p className="text-sm text-muted-foreground">{facility.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    <AnimateOnScroll>
                        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border mt-16">
                            <div className="grid lg:grid-cols-2 gap-8 items-center">
                                <div className="relative h-48 flex justify-center items-center">
                                     <Image 
                                        src={issoImage.src}
                                        alt="ISSO Logo"
                                        width={250}
                                        height={120}
                                        className="object-contain"
                                        data-ai-hint={issoImage.hint}
                                    />
                                </div>
                                <div className="lg:col-span-1">
                                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">A Culture of Excellence with ISSO</h2>
                                    <p className="text-muted-foreground text-base mb-4">
                                        Through our collaboration with the International Schools Sports Organization (ISSO), our students compete at higher levels, experience a broader sporting community, and strengthen a culture of excellence, teamwork, and ambition.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Sports Day: A Philosophy in Motion</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-4xl mx-auto">
                                Sports Day at aLphabet is a celebration of energy, spirit, and sheer human determination. From the first drumbeat of the marchpast to the final sprint on the track, the day pulses with life, excitement, and ambition. Here, every participant is a champion, and every moment leaves an imprint of determination, joy, and possibility.
                            </p>
                        </AnimateOnScroll>
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {sportsDayGallery.map((image, index) => (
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

                </div>
            </div>
        </div>
    );
}
