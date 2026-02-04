
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, Shield, Users, Heart, BrainCircuit, MessageSquare, Briefcase } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const houses = [
    { name: 'Centaur', color: 'text-green-500', bgColor: 'bg-green-500/10', borderColor: 'border-green-500', description: "Embodying wisdom and compassion." },
    { name: 'Pegasus', color: 'text-blue-500', bgColor: 'bg-blue-500/10', borderColor: 'border-blue-500', description: "Soaring with creativity and inspiration." },
    { name: 'Phoenix', color: 'text-red-500', bgColor: 'bg-red-500/10', borderColor: 'border-red-500', description: "Rising with resilience and strength." },
    { name: 'Sphinx', color: 'text-yellow-500', bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500', description: "Guarding knowledge with intelligence." },
];

const leadershipSkills = [
    { icon: Users, title: "Collaboration" },
    { icon: MessageSquare, title: "Communication" },
    { icon: BrainCircuit, title: "Problem-Solving" },
    { icon: Briefcase, title: "Responsibility" },
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FleaderShip%2Fleader-Gallery1.webp?alt=media&token=68510f23-6e94-4ec5-988b-e058f0ede6a8", hint: "students voting" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FleaderShip%2Fleader-Gallery2.webp?alt=media&token=2da6fec6-1f29-4646-babe-b6095850710c", hint: "student council meeting" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FleaderShip%2Fleader-Gallery3.webp?alt=media&token=e3b9a9a5-de46-41d5-bff0-5bbf5c7bcf45", hint: "house competition" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FleaderShip%2Fleader-Gallery4.webp?alt=media&token=9677eda2-4d8c-47e5-811c-ae6c8797aa9c", hint: "student leader speaking" },
];

export default function StudentLeadershipContent() {
    const { studentUnionHero } = placeholderImages;
    const title = "Student Leadership";

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[110vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FStudent%20Leadership.jpg?alt=media&token=7d57d110-4797-4273-8eea-a8f4ff958efd"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"student leaders"}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">The Heartbeat of Student Leadership</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Student Leadership is the heartbeat of aLphabet—a voice, a force, and a responsibility carried with pride. Elected by their peers and faculty representatives, these student leaders stand for the entire community, representing not just opinions but the spirit and pulse of the school.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Leadership in Action</h3>
                                <div className="text-muted-foreground space-y-4">
                                  <p>They drive initiatives, amplify student voices, solve challenges, and work to make school life stronger, bolder, and more connected. From championing school spirit to shaping a better learning environment, student leadership is where vision meets action.</p>
                                  <p>This is more than titles and meetings—it’s where students step up, take ownership, and learn what it means to lead with courage, integrity, and purpose. Leadership begins early - with some student leaders elected from the primary years as well (Grade 5).</p>
                                </div>
                            </div>
                             <div className="grid grid-cols-2 gap-4">
                                {leadershipSkills.map(skill => (
                                    <div key={skill.title} className="bg-card p-6 rounded-lg shadow-sm text-center">
                                        <skill.icon className="h-8 w-8 text-accent mx-auto mb-3"/>
                                        <h4 className="font-semibold text-foreground">{skill.title}</h4>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The House System: A Pillar of Unity</h2>
                             <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                With four houses, students and teachers alike are part of something bigger than themselves, creating bonds that celebrate teamwork, camaraderie, and healthy competition.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {houses.map((house, index) => (
                                <AnimateOnScroll key={house.name} delay={index * 100}>
                                    <div className={`p-6 rounded-xl shadow-lg h-full text-center border-t-4 ${house.borderColor} ${house.bgColor}`}>
                                        <h3 className={`text-2xl font-bold ${house.color}`}>{house.name}</h3>
                                        <p className="text-sm text-muted-foreground mt-2">{house.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                           <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Gallery: Leaders in the Making</h2>
                       </AnimateOnScroll>
                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                           {galleryImages.map((image, index) => (
                               <AnimateOnScroll key={index} delay={index * 100}>
                                   <div className="relative h-64 w-full rounded-xl overflow-hidden shadow-lg group">
                                       <Image
                                           src={image.src}
                                           alt={image.hint}
                                           fill
                                           sizes="(max-width: 640px) 100vw, 50vw"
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
