
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    Rocket, BookOpen, HandHelping, Laptop, Users, Globe, User, Clock, Drama, Globe2, Network, Recycle, Award, ArrowRight, Brain, MessageSquare, Search, CheckCircle, GraduationCap, Heart
} from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const transdisciplinaryThemes = [
    { 
        icon: User, 
        title: "Who we are", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction%2011.jpeg?alt=media&token=b8c9ba48-57ac-456b-b7d0-25a39a07630f", 
        hint: "identity exploration"
    },
    { 
        icon: Clock, 
        title: "Where we are in place and time", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction%2012.jpeg?alt=media&token=7e83230d-903b-495e-8b7f-33111d2d6c3c", 
        hint: "history and map"
    },
    { 
        icon: Drama, 
        title: "How we express ourselves", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction.jpeg?alt=media&token=8566df7c-6dbf-4d78-88fc-d14e2e6b776d", 
        hint: "creative expression"
    },
    { 
        icon: Globe2, 
        title: "How the world works", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction%2014.jpeg?alt=media&token=af1cc3c3-a57d-46b8-ae0f-09dcb92dbab3", 
        hint: "scientific discovery"
    },
    { 
        icon: Network, 
        title: "How we organize ourselves", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction1.jpeg?alt=media&token=45009e6a-0b28-4a98-890c-b0dd82f2ac39", 
        hint: "systems and structures"
    },
    { 
        icon: Recycle, 
        title: "Sharing the planet", 
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FTransdisciplinary%2FPYPinaction15.jpeg?alt=media&token=8630709f-f3ec-4b07-bef0-597f65300702", 
        hint: "sustainability concept"
    },
];

const subjects = [
    "Social Studies", "Mathematics", "Language (English)", 
    "Language Acquisition (Hindi, Tamil, French)", 
    "The Arts (Visual Arts, Music, Dance)", 
    "PSPE (Personal, Social & Physical Education)"
];

export default function PYPPageContent() {
    const { pypHero } = placeholderImages;
    const pypModelImage = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2Fpyp-model-en%20(1).png?alt=media&token=cee9a6af-eae6-4fa7-ad38-e1a233a67401";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FPrimary%20Years%20Programme%20Header.jpg?alt=media&token=eb611344-9610-41a9-93d2-bce982f568e1"}
                        alt="Primary Years Programme"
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
                                Primary Years Programme (PYP)
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-32">
                    
                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <div className="relative w-full h-auto cursor-pointer hover:opacity-80 transition-opacity">
                                        <Image
                                            src={pypModelImage}
                                            alt="PYP Programme Model"
                                            width={400}
                                            height={400}
                                            className="mx-auto"
                                            data-ai-hint="PYP model diagram"
                                        />
                                    </div>
                                </DialogTrigger>
                                <DialogContent className="max-w-3xl p-2 bg-transparent border-0 shadow-none">
                                    <Image
                                        src={pypModelImage}
                                        alt="PYP Programme Model"
                                        width={800}
                                        height={800}
                                        className="w-full h-auto rounded-lg"
                                    />
                                </DialogContent>
                            </Dialog>
                            <div className="text-center lg:text-left space-y-6">
                                <h2 className="text-2xl md:text-3xl font-serif italic text-primary">
                                    A Foundation for Lifelong Inquiry
                                </h2>
                                <div className="text-muted-foreground leading-relaxed space-y-4 text-base">
                                    <p>
                                        From the earliest years, children are natural observers and curious explorers. They actively make sense of the world by asking questions, trying things out, and learning from the people around them. Through these experiences and interactions, they begin to understand themselves, others, and how the world works. This forms the foundation for international-mindedness in the PYP.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Themes Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Six Transdisciplinary Themes</h2>
                            <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
                                These themes frame learning around big, meaningful ideas—helping children understand themselves, others, and the world, while making deep connections across disciplines.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-5xl mx-auto">
                            {transdisciplinaryThemes.map((theme, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="group relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-lg border">
                                        <Image
                                            src={theme.image}
                                            alt={theme.title}
                                            fill
                                            sizes="(max-width: 768px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            data-ai-hint={theme.hint}
                                        />
                                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                            <div className="bg-white/20 backdrop-blur-md p-3 rounded-full mb-3 text-white border border-white/30">
                                                <theme.icon className="h-6 w-6" />
                                            </div>
                                            <h3 className="text-white font-bold text-sm md:text-lg drop-shadow-md">{theme.title}</h3>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* EYP Section */}
                    <AnimateOnScroll>
                        <section className="space-y-12">
                            <div className="text-center">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Early Years Programme (EYP)</h2>
                                <p className="text-muted-foreground font-semibold text-xl mt-2">Discoverers, Explorers, Learners</p>
                            </div>
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div className="space-y-6 text-muted-foreground leading-relaxed">
                                    <p>
                                        The Early Years Programme (EYP) at aLphabet is where curiosity takes root and the joy of learning begins. Children progress through carefully designed stages that nurture their natural sense of wonder, independence, imagination and creativity.
                                    </p>
                                    <p>
                                        The EYP curriculum is rich, balanced, and inquiry-driven—with a focus on social & emotional development, cognitive development, language & communication, physical development, creative & aesthetic expression, value education & life skills, and environmental awareness.
                                    </p>
                                    <div className="bg-card p-6 rounded-2xl shadow-sm border">
                                        <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                                            <Brain className="h-5 w-5 text-accent" /> individuality & Confidence
                                        </h4>
                                        <p className="text-sm">
                                            Children grow in confidence, learning to make decisions, manage routines, and express ideas and emotions in their own unique ways. Outdoor learning and long-term projects deepen their understanding, while specialist-led experiences in the arts, science, and technology broaden their horizons.
                                        </p>
                                    </div>
                                </div>
                                <div className="relative h-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-2xl">
                                    <Image 
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FKG_ConfidenceIndependenc.jpeg?alt=media&token=27b25ecd-2fb5-435b-ae30-ed1353132c40"
                                        alt="Early Years Learning"
                                        fill
                                        className="object-cover"
                                        data-ai-hint="young child playing"
                                    />
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* PYP 1-5 Section */}
                    <AnimateOnScroll>
                        <section className="space-y-12">
                            <div className="text-center">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">PYP YEARS 1 - 5 (GRADES 1-5)</h2>
                            </div>
                            <div className="grid lg:grid-cols-2 gap-12 items-center">
                                <div className="lg:order-last space-y-6">
                                    <p className="text-lg text-muted-foreground leading-relaxed">
                                        In the primary grades, the PYP comes alive at aLphabet through a balance of academic rigor, creativity, and social-emotional development. Our classrooms are dynamic learning communities where children’s questions spark exploration, where inquiry and play intersect, and where teachers are co-thinkers and collaborators.
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {subjects.map((subject, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-xl border-l-4 border-accent shadow-sm">
                                                <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                                                <span className="text-sm font-medium">{subject}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <Card className="border-accent/20 shadow-md">
                                        <CardHeader className="bg-accent/10">
                                            <CardTitle className="text-primary text-lg flex items-center gap-2">
                                                <Search className="h-5 w-5" /> Inquiry Examples
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-6 space-y-4">
                                            <div className="border-b pb-4">
                                                <p className="text-sm font-bold text-foreground">Grade 3: "How the world works"</p>
                                                <p className="text-sm text-muted-foreground italic">Studying Earth’s changes through science, geography, art, and literature, while reflecting on human responses to these shifts.</p>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-foreground">Grade 1: "Sharing the planet"</p>
                                                <p className="text-sm text-muted-foreground italic">Investigating living things, their needs, and our responsibility to care for them.</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <p className="text-sm text-muted-foreground p-4 bg-muted rounded-xl border-l-4 border-primary">
                                        <strong>Language Choice:</strong> Beginning in Grade 1, students choose a language—Hindi, Tamil, or French—and continue with it throughout their PYP journey to support fluency and cultural appreciation.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Assessment Section */}
                    <AnimateOnScroll>
                        <section className="space-y-12">
                            <div className="text-center">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Assessment for Learning</h2>
                                <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">
                                    Assessments in the PYP help us understand what each student knows and how they are growing. It is a shared journey between teachers, students, and parents.
                                </p>
                            </div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <Card className="border-primary/20 hover:border-primary transition-colors shadow-lg">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 text-primary">
                                            <MessageSquare className="h-6 w-6 text-accent" /> Formative Assessment
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            Conducted via informal methods during the learning process. These provide ongoing feedback through:
                                        </p>
                                        <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
                                            <li>Classwork & Projects</li>
                                            <li>Homework</li>
                                            <li>Self-checks & Peer-checks</li>
                                        </ul>
                                    </CardContent>
                                </Card>
                                <Card className="border-primary/20 hover:border-primary transition-colors shadow-lg">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-3 text-primary">
                                            <Award className="h-6 w-6 text-accent" /> Summative Assessment
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground">
                                            Occurs at the end of each unit to evaluate development against benchmarks.
                                        </p>
                                        <p className="text-sm font-semibold text-foreground">
                                            Grade 4+ End-of-term assessments:
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            A comprehensive measure of progress across the entire term, providing a deeper look at student achievement.
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Exhibition Section */}
                    <AnimateOnScroll>
                        <section className="bg-primary text-primary-foreground p-8 md:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <GraduationCap size={200} />
                            </div>
                            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                                <div className="space-y-6">
                                    <div className="inline-block bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-bold">The Capstone Experience</div>
                                    <h2 className="text-3xl md:text-5xl font-headline font-bold">Grade 5 PYP Exhibition</h2>
                                    <p className="text-lg text-primary-foreground/90 leading-relaxed">
                                        The PYP Journey culminates in the Grade 5 PYP Exhibition, where students select a United Nations Sustainable Development Goal that inspires them and design an in-depth project around it. 
                                    </p>
                                    <p className="text-lg text-primary-foreground/90 leading-relaxed">
                                        Drawing on everything they have learned, they research, collaborate, and take action—showcasing their capacity to be creative, compassionate problem-solvers for real-world challenges.
                                    </p>
                                    <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-bold rounded-full">
                                        <Link href="/student-life/exhibitions/pypx">Learn More about PYPx <ArrowRight className="ml-2 h-5 w-5" /></Link>
                                    </Button>
                                </div>
                                <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-white/20">
                                    <Image 
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FPYP%2FIMG_0116-min.jpg?alt=media&token=e464d088-c46b-41e0-a069-d03b6472bdf9"
                                        alt="PYP Exhibition"
                                        fill
                                        className="object-cover"
                                        data-ai-hint="students presenting projects"
                                    />
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* CTA */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div className="text-left">
                                <h3 className="text-2xl font-bold text-primary">Discover the aLphabet Difference</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl">
                                    Experience how our inquiry-driven approach shapes curious and confident young learners.
                                </p>
                           </div>
                            <div className="flex gap-4">
                                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 rounded-full">
                                    <Link href="/enrollment/visit-us">Schedule a Visit</Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="rounded-full">
                                    <Link href="/pathways/middle-years-programme-myp">Next: Explore MYP</Link>
                                </Button>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
