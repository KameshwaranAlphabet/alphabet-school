
"use client";

import Image from 'next/image';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookOpen, CheckCircle, ExternalLink, GraduationCap, Shield } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const benefits = [
    {
        icon: GraduationCap,
        title: "Dual Certification",
        description: "Graduates earn both the globally-renowned IB Diploma and the US-recognized aLphabet Diploma (MSA)."
    },
    {
        icon: Shield,
        title: "Mark of Quality",
        description: "The MSA accreditation signals that aLphabet meets rigorous standards for educational excellence and continuous improvement."
    },
    {
        icon: BookOpen,
        title: "Broader Opportunities",
        description: "This dual qualification strengthens university applications, particularly for institutions in the United States."
    }
];


export default function TheAlphabetDiplomaContent() {
    const { alphabetDiplomaHero, msaLogo } = placeholderImages;
    const title = "The aLphabet Diploma";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FThe%20aLphabet%20Diploma%20Header.jpg?alt=media&token=6950dba3-603e-4539-980d-3f81e6c80364"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={""}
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

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Gateway to Global Recognition</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The aLphabet Diploma, powered by our Middle States Association (MSA) accreditation, provides our graduates with a US High School Diploma, giving them a distinct advantage in their journey to higher education worldwide.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Benefits Section */}
                     <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {benefits.map((benefit, index) => (
                                <AnimateOnScroll key={benefit.title} delay={index * 150}>
                                    <Card className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                            <benefit.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow">{benefit.description}</p>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>


                    {/* MSA Section */}
                    <AnimateOnScroll>
                        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border">
                            <div className="grid lg:grid-cols-3 gap-12 items-center">
                                <div className="lg:col-span-1 flex flex-col items-center text-center">
                                    <div className="relative h-28 w-56 mb-4">
                                        <Image
                                            src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FThe%20aLphabet%20Diploma%2FMSA%20(1).png?alt=media&token=febdf082-675e-491e-a7b0-3514689beb00"
                                            alt="Middle States Association Logo"
                                            fill
                                            sizes="(max-width: 1024px) 50vw, 20vw"
                                            className="object-contain"
                                            data-ai-hint="Middle States Association logo"
                                        />
                                    </div>
                                    <Button asChild variant="outline">
                                        <a href="https://msa-cess.org/" target="_blank" rel="noopener noreferrer">
                                            Visit msa-cess.org <ExternalLink className="ml-2 h-4 w-4" />
                                        </a>
                                    </Button>
                                </div>
                                <div className="lg:col-span-2">
                                    <h2 className="text-2xl font-headline font-bold text-primary mb-4">About the Middle States Association (MSA)</h2>
                                    <div className="text-muted-foreground space-y-4">
                                        <p>
                                            Middle States Association, based out of the United States was founded in 1887, and is a respected, effective, and time-tested methodology for school growth. It is an ongoing, voluntary cycle of comprehensive internal and external assessments, short- and long-term strategic planning, and periodic reporting sustained by professional partnership and support.
                                        </p>
                                        <p>
                                           It is intended to serve as a framework for schools to meet their own unique goals for student learning while maintaining alignment with research-based Standards for Accreditation that define the characteristics of high-quality, effective learning communities.
                                        </p>
                                        <p>
                                            The accreditation helps students obtain the United States (US) High-School Diploma - MSA, along with the IB DP Certificate once they graduate from Grade XII. As an MSA accredited school, aLphabet is recognised as a leader in providing academic excellence. Continuing to be an IB Continuum School, we will provide graduates of IB DP with two graduating certificates - The IB DP Certificate and the aLphabet Diploma (MSA).
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                     <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Two Diplomas, Endless Possibilities</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                Our dual-certification pathway ensures that aLphabet graduates are exceptionally prepared and highly competitive applicants for universities in the US and across the globe.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
