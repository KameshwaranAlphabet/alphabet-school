
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookOpen, CheckSquare, Globe, HandHelping, Languages, TrendingUp } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

const programs = [
    {
        title: "English Immersive Programme (EIP)",
        icon: TrendingUp,
        description: "The English Immersive Programme offers tailored support for students who need additional guidance in adapting to English-medium learning. Designed as an intensive two-week phase — extendable up to four weeks — the programme strengthens essential language skills in listening, speaking, reading, writing, and comprehension. With guided worksheets, one-on-one tutorials, and individual teacher mentoring, students build both confidence and fluency while staying aligned with class objectives.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FSupport%20in%20MYP%20%26%20DP%2Fsupport%20in%20myp%20%26%20dp%201.webp?alt=media&token=ec115867-da22-4403-afe3-830bee3bb694",
        imageHint: placeholderImages.eipImage.hint
    },
    {
        title: "English B",
        icon: BookOpen,
        description: "At the Diploma level, students continue to advance their language proficiency through the English B course, which emphasizes both academic and functional fluency. The programme integrates vocabulary development, grammar refinement, comprehension, and interactive dialogue to equip students for success in academic writing and real-world communication. By encouraging self-expression, cultural understanding, and confidence, English B nurtures key attributes of the IB Learner Profile.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FSupport%20in%20MYP%20%26%20DP%2Fsupport%20in%20myp%20%26%20dp%202.webp?alt=media&token=5604fcff-6e07-45b3-be3c-33d8a1670095",
        imageHint: placeholderImages.englishBImage.hint
    },
    {
        title: "Language A – Self-Supported Self-Taught (SSST)",
        icon: Globe,
        description: "The Self-Taught Language A programme empowers students to pursue higher-level study in their native language while engaging fully in the IB Diploma framework. Currently, aLphabet supports Self-Taught Korean, offering a personalized study plan developed in collaboration with an external tutor and a school supervisor. Weekly sessions focus on literary analysis, writing, and oral assessments, supported by access to digital archives, the school library, and AI-enabled research tools. This unique approach allows learners to preserve their linguistic and cultural identity while honing their analytical and communication skills.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FSupport%20in%20MYP%20%26%20DP%2Fsupport%20in%20myp%20%26%20dp%203.webp?alt=media&token=41457ef6-9989-4b53-8cc4-e081281b4d5f",
        imageHint: placeholderImages.ssstImage.hint
    }
];

export default function InMypAndDpContent() {
    const { mypDpSupportHero } = placeholderImages;
    const title = "Support in MYP & DP";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FSupport%20in%20MYP%20%26%20DP%20Header.jpg?alt=media&token=c7bcca07-8577-47eb-9f9d-fdcf90c42453"}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                A Pathway for Every Learner
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Every learner’s journey is unique — and our learning support team is here to make sure no one walks that path alone. Through tailored academic and language guidance, students gain confidence, overcome challenges, and grow into independent thinkers. Within the MYP and DP programmes, we champion inclusivity by meeting learners where they are and guiding them toward where they can go.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Programs Section */}
                    <section className="space-y-16">
                        {programs.map((program, index) => (
                            <AnimateOnScroll key={program.title}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={program.image}
                                            alt={program.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={program.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <program.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{program.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}
