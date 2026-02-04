

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookHeart, HandHelping, PlayCircle, Users, Milestone, Globe } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const projects = [
    {
        title: "Service as Action",
        grade: "Starting in Grade 6",
        description: "Students begin their journey by exploring real-world issues through community service, advocacy, and research, developing a keen awareness of needs in various communities and addressing them through service learning.",
        icon: HandHelping,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(MYP)%2FService%20as%20Action.jpg?alt=media&token=dad4bcb6-6ad9-4df3-97bc-09849241f9ce",
        imageHint: placeholderImages.serviceAsActionMYP1.hint
    },
    {
        title: "Community Project",
        grade: "Grade 8",
        description: "Learners consolidate their experiences into a sustained, meaningful project. They identify a community need, design a solution, and reflect on their impact, empowering them to act as true changemakers.",
        icon: Users,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(MYP)%2FCommunity%20Project.jpg?alt=media&token=98854b38-f086-4ac0-8f28-b1149e56d8e2",
        imageHint: placeholderImages.serviceAsActionMYP2.hint
    },
    {
        title: "Personal Project",
        grade: "Grades 9 & 10",
        description: "A self-driven journey where students channel their skills and passions into a significant product or outcome. This IB-assessed project is a profound opportunity to explore what matters most and showcase their growth as lifelong learners.",
        icon: BookHeart,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(MYP)%2FPersonal%20Project.jpg?alt=media&token=e6fa8e3b-9698-4027-ac5f-e2f917432245",
        imageHint: placeholderImages.serviceAsActionMYP3.hint
    }
];

export default function ServiceAsActionMYPContent() {
    const { serviceAsActionMYPHero } = placeholderImages;
    const title = "Service as Action (MYP)";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(MYP).jpg?alt=media&token=45232e9d-6637-4972-8e4d-928602150f64"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"myp service"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <div>
                            <p className="text-lg text-accent font-semibold drop-shadow-md">The aLphabet Difference</p>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title}
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                             <p className="text-lg text-muted-foreground leading-relaxed">
                                Through MYP projects, students experience the responsibility of completing a significant piece of work over an extended period of time, as well as the need to reflect on their learning and the outcomes of their work—key skills that prepare students for success in further study, the workplace and the community.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Projects Section */}
                    <section className="space-y-16">
                        {projects.map((project, index) => (
                             <AnimateOnScroll key={project.title}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={project.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <project.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
                                                <p className="font-semibold text-accent">{project.grade}</p>
                                            </div>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                                    </div>
                                </div>
                             </AnimateOnScroll>
                        ))}
                    </section>

                     {/* Call to Action Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-primary">Preparing for the Diploma Programme</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    The experiential learning from these projects paves the way for the Creativity, Activity, Service (CAS) component of the DP.
                                </p>
                           </div>
                            <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                               <Link href="/pathways/diploma-programme-dp">Explore the DP <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
