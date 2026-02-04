
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BrainCircuit, Drama, Music, Trophy } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Card } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay"


const competitions = [
    {
        title: "Sports",
        icon: (
            <div className="w-24 h-24">
                <DotLottieReact
                  src="https://lottie.host/23caf858-3318-4480-8bd1-b541826faa4d/iaDvkPocVi.lottie"
                  loop
                  autoplay
                  style={{ width: '96px', height: '96px' }}
                />
            </div>
        ),
        description: "From the sharp serves of table tennis and quiet intensity of Chess, to the fierce tackles on the football field and the steady rhythm of basketball on court — the Interhouse Sports competitions are a celebration of teamwork, endurance, and spirit. Every match has its own pulse — moments of quiet focus, sudden bursts of energy, and the kind of determination that only comes from playing for something bigger than yourself. Wins are celebrated, losses are learned from, and through it all, one thing stands out — the pride of playing with heart and the unshakable bond of house spirit.",
        gallery: [
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FSports1.jpg?alt=media&token=8b87d4e2-5a4d-4271-ad80-6687c755e65f", hint: placeholderImages.interhouseSports1.hint },
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FSports2.jpg?alt=media&token=d55e8880-2147-4829-a470-24bdf55ff86e", hint: placeholderImages.interhouseSports2.hint },
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FSports3.jpg?alt=media&token=0c9eef5d-f1b8-479a-b897-47efe20bb41b", hint: placeholderImages.interhouseSports3.hint },
        ]
    },
    {
        title: "Academic & Creative Challenges",
        icon: (
             <div className="w-24 h-24">
                <DotLottieReact
                  src="https://lottie.host/fc67d965-e9de-4995-a63e-e777b44b7aea/FpvksBk1zA.lottie"
                  loop
                  autoplay
                   style={{ width: '96px', height: '96px' }}
                />
            </div>
        ),
        description: "From building the tallest tower, creating ads for products, designing innovative solutions in Design Masters, and pitching ideas in Shark Tank Junior, to cracking codes in the Escape Room and racing through the Math Marathon (and more!), our students bring their creativity, curiosity, and courage to the forefront. Whether it is turning a picture into a poem, designing for impact, or testing memory and geography skills, each competition at aLphabet celebrates problem-solving, teamwork, and innovation. These events aren’t just contests — they are playgrounds for young minds to experiment, imagine, and shine, showing that learning can be as thrilling as it is inspiring.",
        gallery: [
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FAcademic1.jpg?alt=media&token=5dbd8ba8-2ebb-4c41-b657-b4f5e6ac811e", hint: placeholderImages.interhouseAcademic1.hint },
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FAcademic2.png?alt=media&token=9ded43cd-f293-4563-acab-366eb1a4e5ca", hint: placeholderImages.interhouseAcademic2.hint },
            { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FInter-house%20Competitions%2FAcademic3.jpg?alt=media&token=ff029d32-03b2-4797-a823-0fa7c72402eb", hint: placeholderImages.interhouseAcademic3.hint },
        ]
    }
];

export default function InterHouseCompetitionsContent() {
    const { interhouseHero } = placeholderImages;
    const title = "Inter-house Competitions";

    const CarouselPlugin = React.useRef(
      Autoplay({ delay: 4000, stopOnInteraction: true })
    );

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[110vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FInter-house%20Competitions%20(1).jpg?alt=media&token=5e054dcf-8b91-4a07-aaf9-7ebbbad75e68"
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={interhouseHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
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
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">The Heartbeat of School Spirit</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Inter-house competitions are the heartbeat of school spirit at aLphabet. They are where passion meets performance, strategy meets strength, and creativity meets challenge. Across academics, arts, and athletics, these events ignite a friendly rivalry that pushes students to collaborate, innovate, and achieve their best, all while building an unshakable sense of community and house pride.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {competitions.map((competition, index) => (
                        <AnimateOnScroll key={competition.title}>
                           <Card className="p-8 md:p-12 border rounded-2xl shadow-lg grid md:grid-cols-2 gap-12 items-center">
                                <div className={index % 2 === 1 ? 'md:order-last' : ''}>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-20 h-20 flex items-center justify-center">
                                            {competition.icon}
                                        </div>
                                        <h2 className="text-3xl font-headline font-bold text-primary">{competition.title}</h2>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">{competition.description}</p>
                                </div>
                                <div className="w-full">
                                    <Carousel 
                                        plugins={[CarouselPlugin.current]} 
                                        className="w-full"
                                        onMouseEnter={CarouselPlugin.current.stop}
                                        onMouseLeave={CarouselPlugin.current.play}
                                    >
                                        <CarouselContent>
                                            {competition.gallery.map((image, imgIndex) => (
                                                <CarouselItem key={imgIndex}>
                                                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border-4 border-card">
                                                         <Image 
                                                            src={image.src} 
                                                            alt={image.hint} 
                                                            fill 
                                                            sizes="50vw" 
                                                            className="object-cover" 
                                                            data-ai-hint={image.hint}
                                                        />
                                                    </div>
                                                </CarouselItem>
                                            ))}
                                        </CarouselContent>
                                        <CarouselPrevious className="left-2" />
                                        <CarouselNext className="right-2"/>
                                    </Carousel>
                                </div>
                            </Card>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </div>
    );
}
