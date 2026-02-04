
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { HeartHandshake, ShieldCheck, TrendingUp, HandHelping, BookOpen, Users, GraduationCap, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const supportPillars = [
    {
        title: "ESL Support",
        description: "Helping English as a Second Language learners thrive with inclusive, inquiry-driven classroom integration.",
        icon: HandHelping,
        href: "/pathways/learning-support/in-pyp-esl"
    },
    {
        title: "Inclusive Support",
        description: "Ensuring every student has the resources and environment to succeed, regardless of their learning style.",
        icon: Users,
        href: "/the-alphabet-difference/learning-support/inclusive-support"
    },
    {
        title: "Academic Guidance",
        description: "Providing counseling and guidance to help students navigate their academic journey and prepare for the future.",
        icon: GraduationCap,
        href: "/pathways/learning-support/academic-guidance"
    }
];

export default function LearningSupportContent() {
    const { learningSupportHero, mypDpImage } = placeholderImages;

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white sticky top-0 overflow-hidden z-10">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={learningSupportHero.src}
                        alt="Learning Support"
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={learningSupportHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-32">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Learning Support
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
                                Nurturing Every Learner's Journey
                            </h2>
                            <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
                                <p>
                                    Joining aLphabet International School is the first step in your child’s IB journey. Our admissions team is here to guide you through every stage of the process—from understanding programme options to completing the application. We welcome families to connect with us, explore our curriculum, and discover how we nurture both academic excellence and personal growth.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                     {/* Support Pillars Section */}
                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {supportPillars.map((pillar, index) => (
                                <AnimateOnScroll key={pillar.title} delay={index * 150}>
                                    <Card className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                            <pillar.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow mb-4">{pillar.description}</p>
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={pillar.href}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                                        </Button>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>


                    {/* MYP & DP Support Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image src={mypDpImage.src} alt="MYP and DP students in discussion" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" data-ai-hint={mypDpImage.hint} />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">Support in MYP and DP</h2>
                                <p className="text-muted-foreground mb-6">As students advance, our support systems adapt to meet their evolving needs, especially in language acquisition.</p>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-4 p-4 bg-card rounded-lg shadow-sm">
                                        <div className="bg-primary/10 p-2 rounded-full"><TrendingUp className="h-5 w-5 text-primary" /></div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">English Immersion</h4>
                                            <p className="text-sm text-muted-foreground">Intensive language support to ensure students can fully access the curriculum.</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4 p-4 bg-card rounded-lg shadow-sm">
                                        <div className="bg-primary/10 p-2 rounded-full"><BookOpen className="h-5 w-5 text-primary" /></div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">English B</h4>
                                            <p className="text-sm text-muted-foreground">An IB Language Acquisition course designed for students with some prior experience in English.</p>
                                        </div>
                                    </li>
                                     <li className="flex items-start gap-4 p-4 bg-card rounded-lg shadow-sm">
                                        <div className="bg-primary/10 p-2 rounded-full"><HeartHandshake className="h-5 w-5 text-primary" /></div>
                                        <div>
                                            <h4 className="font-semibold text-foreground">Self-Taught Korean</h4>
                                            <p className="text-sm text-muted-foreground">Supporting native Korean speakers in maintaining and developing their mother tongue proficiency.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Contact & Prospectus Section */}
                    <AnimateOnScroll>
                        <div className="bg-primary text-primary-foreground p-8 md:p-12 rounded-2xl text-center shadow-lg">
                            <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
                            <p className="mt-2 text-primary-foreground/80 max-w-xl mx-auto mb-6">
                                We know choosing the right school is a big decision. Our team is always ready to help with any questions you have about our curriculum, student life, or how we support individual needs.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                                <Button asChild size="lg" variant="secondary">
                                    <Link href="/enrollment/have-a-question">Contact Us</Link>
                                </Button>
                                <Button asChild size="lg" className="glass-cta">
                                    <Link href="/enrollment/prospectus">View Prospectus</Link>
                                </Button>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
