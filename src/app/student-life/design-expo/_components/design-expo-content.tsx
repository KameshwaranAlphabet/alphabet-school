
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Sparkles, Video, Palette } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Design%20Expo%2FDesignexhibito.jpeg?alt=media&token=666154ca-febc-4ff3-87ad-c4ceed40c480", hint: "student presenting project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Design%20Expo%2FDesignexhibiton-option.jpeg?alt=media&token=827f4be6-1f31-4f5e-92e7-76f938bf6c38", hint: "innovative student design" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Design%20Expo%2FDesignexhibiton.jpeg?alt=media&token=eafca704-5365-45fa-aef6-525099f1f244", hint: "3d printed model" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Design%20Expo%2FDesignexhibitonoption.jpeg?alt=media&token=e8180c69-9d6e-424f-9d64-2349b5f3a1a4", hint: "interactive student exhibit" },
];

export default function DesignExpoContent() {
    const { designExpoHero } = placeholderImages;
    const title = "Design Expo";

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
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2FDesign%20Expo%20-1.jpg?alt=media&token=a3b3dcac-b47f-4b52-ab26-8fa3d9145c61"
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={designExpoHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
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
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Where Innovation Takes Shape</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The Annual Design Expo is a vibrant showcase of student ingenuity, where learners from across the grades present innovative solutions to real-world problems. This event celebrates the design thinking process, from research and ideation to prototyping and presentation.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Gallery of Innovation</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Fostering Future-Ready Skills</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto mb-6">
                                The Design Expo is more than a display of projects; it's a celebration of creativity, critical thinking, and the entrepreneurial spirit that will empower our students to shape the future.
                            </p>
                             <div className="flex justify-center gap-4">
                                <Button disabled variant="outline"><Camera className="mr-2"/> View Photos (Coming Soon)</Button>
                                <Button disabled variant="outline"><Video className="mr-2"/> Watch Videos (Coming Soon)</Button>
                            </div>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}

    