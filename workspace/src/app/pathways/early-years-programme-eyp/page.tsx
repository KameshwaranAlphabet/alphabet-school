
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
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FFoundations%20in%20Kindergarten%2FKG_Play-BasedInquir.jpeg?alt=media&token=77812217-6fe6-455d-a5fa-9eac8f74695b",
        imageHint: "child exploring texture"
    },
    {
        icon: Paintbrush,
        title: "Creative Expression",
        description: "Children engage with stories, music, movement, and art, inviting them to ask questions, make choices, and express their ideas in a supportive environment.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FFoundations%20in%20Kindergarten%2FKG_CreativeExpressio.jpeg?alt=media&token=73ae6213-01d0-45b5-adad-a6e606498430",
        imageHint: "child with paintbrush"
    },
    {
        icon: Heart,
        title: "Parent Partnership",
        description: "Parents are active partners in this stage, supporting little learners as they develop confidence, communication skills, and a sense of belonging.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FFoundations%20in%20Kindergarten%2FKG_ParentPartnershi.jpeg?alt=media&token=9191437e-a194-4de9-907a-39f0fa88f139",
        imageHint: "parent and child learning"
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
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/EYP%20images%2FConfidence%20%26%20Independence%2FKG_ConfidenceIndependenc.jpeg?alt=media&token=7c280c22-c5dc-4ee7-92ff-4ec5647a3d0f",
        imageKey: "eypConfidence",
    },
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearnin.jpeg?alt=media&token=a5f1575c-fb5c-4f45-a645-fbb3cde418b5", hint: "children learning together" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(1).jpeg?alt=media&token=a02b35ad-ce88-4dcf-ad27-b75fe639624c", hint: "child playing outdoors" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(2).jpeg?alt=media&token=48eecb1e-8013-49a3-a38a-ee9a0bfc6a99", hint: "group activity classroom" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(3).jpeg?alt=media&token=2481103f-cb9b-4306-a8ec-4136ccc2fb1b", hint: "child smiling" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(4).jpeg?alt=media&token=8364d5c5-9a1e-4691-9b96-6690828d8125", hint: "hands on learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(5).jpeg?alt=media&token=775d5501-a805-4ec1-9649-6dd18e34e4b1", hint: "creative art project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(6).jpeg?alt=media&token=09b61565-cd0a-49db-8b1e-bc4c38aea064", hint: "teacher with student" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(7).jpeg?alt=media&token=7451c27f-401b-4f69-8972-30ad859d1523", hint: "children in circle" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(8).jpeg?alt=media&token=5f64c6a5-3ed1-4c16-b761-06a4e13277cf", hint: "play based learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning%20(9).jpeg?alt=media&token=5ad629d1-ed15-4643-9783-26d98df6344f", hint: "student showing work" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FA%20Glimpse%20of%20Joyful%20Learning%2FKG_JoyfulLearning1.jpeg?alt=media&token=f0edf9de-5e0f-40b7-8a5f-0963667d534a", hint: "imaginative play" },
];

export default function KindergartenContent() {
    const { kindergartenHero } = placeholderImages;
    const kinderIntro = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FKG%20%3A%20Where%20the%20Journey%20begins%2FKGJourneyBegin.jpeg?alt=media&token=7716ec5f-d258-4cf5-818a-14bc1ede44d1", hint: "teacher helping student"};
    const kinderIntro2 = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FKG%20%3A%20Where%20the%20Journey%20begins%2FKGJourneyBegins%20(1).jpeg?alt=media&token=bcada945-6bbf-40f0-a4cf-966040bfa905", hint: "children learning together"};
    const kinderIntro3 = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/KinderGardern%2FKG%20%3A%20Where%20the%20Journey%20begins%2FKGJourneyBegins.jpeg?alt=media&token=1bec8051-11ff-437e-8aa4-46a1e30e4c5a", hint: "child smiling classroom"};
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
                            const imageSrc = feature.imageKey ? placeholderImages[feature.imageKey as keyof typeof placeholderImages].src : feature.image || '';
                            const imageHint = feature.imageKey ? placeholderImages[feature.imageKey as keyof typeof placeholderImages].hint : '';
                            return (
                            <AnimateOnScroll key={feature.title}>
                                <section className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                                <div className={`relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                    <Image 
                                        src={imageSrc}
                                        alt={feature.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={imageHint}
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

    
