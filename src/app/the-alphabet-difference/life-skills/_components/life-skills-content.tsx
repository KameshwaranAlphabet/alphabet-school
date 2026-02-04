

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    BrainCircuit, HeartPulse, Target, Clock, SlidersHorizontal, 
    CircleDollarSign, Wrench, Users, Mic, MonitorSmartphone, Leaf, BadgeCheck, Zap
} from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const skillCategories = [
    {
        category: "Personal Growth",
        icon: Zap,
        skills: [
            { name: "Self-Awareness & Reflection", icon: BrainCircuit, description: "Practicing journaling, feedback, and reflection to grow as individuals." },
            { name: "Stress Management & Self-Care", icon: HeartPulse, description: "Building routines that include mindfulness, rest, and balance." },
            { name: "Goal Setting & Progress", icon: Target, description: "Setting clear targets and measuring growth over time." },
        ]
    },
    {
        category: "Practical Skills",
        icon: Wrench,
        skills: [
            { name: "Time Management", icon: Clock, description: "Learning to balance academics, activities, and personal commitments." },
            { name: "Organization & Planning", icon: SlidersHorizontal, description: "Using tools, planners, and digital apps to stay on top of responsibilities." },
            { name: "Financial Literacy", icon: CircleDollarSign, description: "Budgeting, saving, and making informed decisions about money." },
        ]
    },
    {
        category: "Interpersonal Skills",
        icon: Users,
        skills: [
            { name: "Collaboration & Leadership", icon: Users, description: "Learning how to work in teams, lead initiatives and resolve conflicts." },
            { name: "Communication", icon: Mic, description: "Expressing ideas clearly in front of groups or digitally." },
        ]
    },
     {
        category: "Modern Skills",
        icon: MonitorSmartphone,
        skills: [
            { name: "Digital & Media Literacy", icon: MonitorSmartphone, description: "Creating presentations, using technology responsibly." },
            { name: "Healthy Living Habits", icon: Leaf, description: "Understanding the importance of nutrition, sleep, and exercise for peak performance." },
        ]
    },
];

export default function LifeSkillsContent() {
    const { lifeSkillsHero } = placeholderImages;
    const title = "Life Skills";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FSocial-Emotional%20Learning%2FLife%20Skills%20Header%201.jpg?alt=media&token=64e608a2-2ed5-4732-8e49-e14f1e2bb25f"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                        data-ai-hint={"resilience skills"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Grades open doors, but life skills build the foundation for what comes after.
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                From managing time to managing emotions, from fixing what’s broken to caring for others - these are some of the skills that shape resilient, capable and future-ready individuals.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {skillCategories.map((category, catIndex) => (
                        <AnimateOnScroll key={category.category}>
                            <section>
                                <div className="text-center mb-12">
                                     <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                                        <category.icon className="h-10 w-10 text-primary" />
                                    </div>
                                    <h2 className="text-3xl font-headline font-bold text-primary">{category.category}</h2>
                                </div>
                                <div className={cn(
                                    "grid gap-6",
                                    category.skills.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
                                )}>
                                    {category.skills.map((skill, index) => {
                                        const Icon = skill.icon;
                                        return (
                                            <motion.div
                                                key={skill.name}
                                                initial={{ opacity: 0, y: 50 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true, amount: 0.3 }}
                                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                                whileHover={{ y: -5 }}
                                                className="h-full"
                                            >
                                                <Card className="bg-card p-6 rounded-xl shadow-md border-l-4 border-accent h-full">
                                                   <div className="flex items-center gap-4">
                                                        <div className="bg-accent/10 p-3 rounded-full">
                                                            <Icon className="w-6 h-6 text-accent" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-semibold text-lg text-foreground">{skill.name}</h3>
                                                        </div>
                                                   </div>
                                                   <p className="text-sm text-muted-foreground mt-3 pl-2">{skill.description}</p>
                                               </Card>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </section>
                        </AnimateOnScroll>
                    ))}
                    

                     <AnimateOnScroll className="mt-20">
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <BadgeCheck className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Building Future-Ready Individuals</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                By integrating these life skills into our curriculum and culture, we're not just preparing students for exams—we're equipping them for life.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
