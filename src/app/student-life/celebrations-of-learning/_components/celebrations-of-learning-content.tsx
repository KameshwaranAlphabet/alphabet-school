"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Presentation, Users, Video } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const celebrations = [
    {
        title: "Student-Led Conferences (SLC)",
        description: "SLCs transform the way learning is shared. Students step into the spotlight, presenting their progress, achievements, and reflections directly to their parents and teachers. It’s a moment of ownership and pride, where learners articulate their growth, set personal goals, and celebrate their successes. Beyond showcasing work, these conferences cultivate self-awareness, confidence, and responsibility, while deepening the partnership between home and school.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FCelebrations%20of%20Learning%2FSLC.jpg?alt=media&token=3827d4af-f1ef-4ee0-a711-412a974d093e",
        imageHint: placeholderImages.slcImage.hint
    },
    {
        title: "End of Unit Celebration",
        description: "Each unit concludes with a celebration of learning, where students take centre stage to showcase their work and share their journey. From class projects to assessments, learners present what they have explored, discovered, and created, explaining their thinking and process to peers, faculty, and the school community. These celebrations are moments of pride, reflection, and connection, making learning visible, meaningful, and unforgettable.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FCelebrations%20of%20Learning%2FEnd%20of%20Unit%20Celebration.jpg?alt=media&token=37d71b0e-6a07-437b-838c-e18368dbf2e3",
        imageHint: placeholderImages.unitCelebrationImage.hint
    },
    {
        title: "MYP Showcase",
        description: "The MYP Showcase is a vibrant exhibition of the creative and intellectual journeys students undertake in Media Arts, Music, and Physical & Health Education (PHE). It's a platform for students to share their passion projects, performances, and innovative work with the entire school community, celebrating their growth as artists, musicians, and healthy individuals.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FCelebrations%20of%20Learning%2FMYP%20Showcase.jpg?alt=media&token=85c88247-23fd-4520-9430-339ff2fe5951",
        imageHint: placeholderImages.mypShowcaseImage.hint
    }
];

export default function CelebrationsOfLearningContent() {
    const { celebrationsHero } = placeholderImages;
    const title = "Celebrations of Learning";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FCelebrations%20of%20Learning%20(1).jpg?alt=media&token=88a5a8a4-d5f2-4816-aee8-16ec3676a972"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"celebrating learning"}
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

                    {celebrations.map((item, index) => (
                        <AnimateOnScroll key={item.title} delay={index * 150}>
                            <Card className="grid md:grid-cols-5 gap-0 items-stretch overflow-hidden shadow-lg border">
                                <div className={`md:col-span-2 relative min-h-[300px] ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 40vw"
                                        className="object-cover"
                                        data-ai-hint={item.imageHint}
                                    />
                                </div>
                                <div className="md:col-span-3 p-8 flex flex-col justify-center">
                                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">{item.title}</h2>
                                    <p className="text-muted-foreground leading-relaxed mb-6">{item.description}</p>
                                    <div className="flex flex-wrap gap-4">
                                        <Button disabled variant="outline"><Camera className="mr-2"/> Photos (Coming Soon)</Button>
                                        <Button disabled variant="outline"><Video className="mr-2"/> Videos (Coming Soon)</Button>
                                    </div>
                                </div>
                            </Card>
                        </AnimateOnScroll>
                    ))}
                    
                </div>
            </div>
        </div>
    );
}
