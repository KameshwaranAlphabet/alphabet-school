"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Sparkles, ArrowRight, Heart, Paintbrush, Search, BrainCircuit, HeartHandshake, Mic, Star } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const kindergartenFeatures = [
    {
        icon: Search,
        title: "Play-Based Inquiry",
        description: "Our toddler program focuses on play, giving children many chances to explore, be creative, and use their senses while learning to focus on one task at a time.",
        image: placeholderImages.kinderPlayBased.src,
        imageHint: placeholderImages.kinderPlayBased.hint
    },
    {
        icon: Paintbrush,
        title: "Creative Expression",
        description: "Children engage with stories, music, movement, and art, inviting them to ask questions, make choices, and express their ideas in a supportive environment.",
        image: placeholderImages.kinderCreative.src,
        imageHint: placeholderImages.kinderCreative.hint
    },
    {
        icon: Heart,
        title: "Parent Partnership",
        description: "Parents are active partners in this stage, supporting little learners as they develop confidence, communication skills, and a sense of belonging.",
        image: placeholderImages.kinderParent.src,
        imageHint: placeholderImages.kinderParent.hint
    }
];

const eypFeatures = [
    {
        icon: Mic,
        title: "Language & Logic",
        description: "Learners experiment with sounds, stories, and songs as their language blossoms. They discover new ways to solve problems using both logic and imagination.",
        imageKey: "eypLang",
    },
    {
        icon: BrainCircuit,
        title: "Creative & Critical Thinking",
        description: "Pretend play evolves into complex storytelling, while early reading, writing, and numeracy skills begin to take shape through meaningful, hands-on activities.",
        imageKey: "eypCreative",
    },
     {
        icon: HeartHandshake,
        title: "Social & Emotional Growth",
        description: "As friendships and routines take shape, children learn to be caring, principled, and open-minded, understanding emotions and respecting differences.",
        imageKey: "eypSocial",
    },
    {
        icon: Star,
        title: "Confidence & Independence",
        description: "Children grow in confidence, learning to make decisions, manage routines, and express their ideas and emotions in their own unique ways.",
        imageKey: "eypConfidence",
    },
];

const galleryImages = [
    { src: placeholderImages.kinderGallery1.src, hint: placeholderImages.kinderGallery1.hint },
    { src: placeholderImages.kinderGallery2.src, hint: placeholderImages.kinderGallery2.hint },
    { src: placeholderImages.kinderGallery3.src, hint: placeholderImages.kinderGallery3.hint },
    { src: placeholderImages.kinderGallery4.src, hint: placeholderImages.kinderGallery4.hint },
];

export default function KindergartenContent() {
    const { kindergartenHero, kinderIntro, kinderIntro2, kinderIntro3 } = placeholderImages;
    const title = "Kindergarten & Early Years";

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
                        src={kindergartenHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={kindergartenHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
                    <div className="absolute bottom-0 left-0 right-0 container pb-24">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-5xl md:text-7xl font-headline font-bold drop-shadow-md tracking-tight">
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
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="grid grid-cols-2 gap-4">
                                <div className="relative h-96 col-span-2 sm:col-span-1 rounded-2xl overflow-hidden shadow-xl">
                                    <Image
                                        src={kinderIntro.src}
                                        alt="Teacher helping a young student"
                                        fill
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={kinderIntro.hint}
                                    />
                                </div>
                                <div className="space-y-4 col-span-2 sm:col-span-1">
                                    <div className="relative h-48 rounded-2xl overflow-hidden shadow-xl">
                                        <Image
                                            src={kinderIntro2.src}
                                            alt="Children learning together"
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={kinderIntro2.hint}
                                        />
                                    </div>
                                    <div className="relative h-44 rounded-2xl overflow-hidden shadow-xl">
                                        <Image
                                            src={kinderIntro3.src}
                                            alt="Child smiling in a classroom"
                                            fill
                                            sizes="(max-width: 640px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={kinderIntro3.hint}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">
                                    Where the Journey Begins
                                </h2>
                                <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
                                    <p>
                                        The early years at aLphabet begin with our Mom & Me and Toddler programs, where the foundations of the IB journey are gently and joyfully laid. These years are about sparking curiosity and nurturing independence through play, exploration, and inquiry.
                                    </p>
                                    <p>
                                        Guided by caring teachers in safe, stimulating spaces, our youngest students begin to embody the IB Learner Profile—becoming inquirers, communicators, and caring individuals—while building the social, emotional, language, and motor skills that form the bedrock for lifelong learning.
                                    </p>
                                </div>
                            </div>
                           
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Kindergarten Features Section */}
                     <section>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Foundations in Kindergarten</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                             {kindergartenFeatures.map((feature, index) => (
                                <AnimateOnScroll key={feature.title} delay={index * 100}>
                                    <div className="bg-card rounded-2xl shadow-lg border-b-4 border-accent h-full text-center overflow-hidden group">
                                        <div className="relative h-48 w-full">
                                            <Image 
                                                src={feature.image}
                                                alt={feature.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                data-ai-hint={feature.imageHint}
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="inline-block bg-accent/10 p-3 rounded-full mb-4 -mt-12 relative z-10 border-4 border-card">
                                                <feature.icon className="h-6 w-6 text-accent" />
                                            </div>
                                            <h3 className="text-xl font-semibold text-primary mb-2">{feature.title}</h3>
                                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                     {/* EYP Features Section */}
                    <section className="space-y-16">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">An Inquiry-Driven Journey in EYP</h2>
                             <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto mt-4">
                                As children progress into the Early Years Programme, their natural sense of wonder is channeled into a rich, balanced, and inquiry-driven curriculum that builds a foundation for a lifelong love of learning.
                            </p>
                        </div>
                        {eypFeatures.map((feature, index) => {
                            const image = placeholderImages[feature.imageKey as keyof typeof placeholderImages];
                            return (
                            <AnimateOnScroll key={feature.title}>
                                <section className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                                <div className={`relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                    <Image 
                                        src={image.src}
                                        alt={feature.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={image.hint}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <feature.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-headline font-semibold text-primary">{feature.title}</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                                </div>
                                </section>
                            </AnimateOnScroll>
                            )
                        })}
                    </section>

                    {/* Photo Gallery Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Glimpse of Joyful Learning</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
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

                    {/* Call to Action Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-primary">Ready for the Next Step?</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    The early years build the confidence and curiosity that guide our students into the Primary Years Programme.
                                </p>
                           </div>
                            <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                               <Link href="/pathways/primary-years-programme-pyp">Explore the PYP <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}