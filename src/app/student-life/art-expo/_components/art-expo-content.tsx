

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Sparkles, Video, Palette, DraftingCompass, Mic, Tv } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FTeardown%20%26%20Exhibition%2FDesignexhibito.jpeg?alt=media&token=135d8314-e869-4a8b-9ba4-0bd76769e9f4", hint: "student presenting project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FTeardown%20%26%20Exhibition%2FDesignexhibiton%20(1).jpeg?alt=media&token=21c803d7-1695-4506-8e30-72929556084c", hint: "innovative student design" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FTeardown%20%26%20Exhibition%2FDesignexhibiton-option.jpeg?alt=media&token=fdcf296a-d9e5-48d5-b22b-3c390e218380", hint: "3d printed model" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FTeardown%20%26%20Exhibition%2FDesignexhibitonoption%20(1).jpeg?alt=media&token=ce9f8415-fa15-47b5-a972-21358bf4fc1e", hint: "interactive student exhibit" },
];

const visualArtsGallery = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FVisual%20Arts%20Exhibition%2FVisual%20arts%20exhibition%202.webp?alt=media&token=05df5c25-48ec-4ab5-b6fa-98205e7a4e2c", hint: "student painting canvas" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FVisual%20Arts%20Exhibition%2FVisual%20arts%20exhibition.webp?alt=media&token=411a8c1a-554a-4ef0-8514-23ece8d564c5", hint: "sculpture on display" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FVisual%20Arts%20Exhibition%2FVisual%20arts%20exhibition3.webp?alt=media&token=7d76f119-5f14-4ee0-a3c5-91622324a8ea", hint: "detailed sketch work" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo%2FVisual%20Arts%20Exhibition%2Fart%20exhibit.webp?alt=media&token=f822c177-669d-455d-b8d3-7c2bf06c30d7", hint: "installation art piece" },
];

const disciplines = [
    { name: "Visual Arts", icon: Palette },
    { name: "Design", icon: DraftingCompass },
    { name: "Media", icon: Tv },
    { name: "Music", icon: Mic },
];

export default function ArtExpoContent() {
    const artExpoHero = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FStudent%20Arts%20Expo.jpg?alt=media&token=faf92895-4831-4082-863f-76da113c1538", hint: "art gallery with student work" };
    const title = "Student Arts Expo";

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
                        src={artExpoHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={artExpoHero.hint}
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

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Celebration of Creativity, Expression, and Dedication</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                The Student Art Showcase brings to life the incredible talent of our students across Visual Arts, Design, Media, Music, and Physical & Health Education (PHE). It is a platform where imagination meets skill, where ideas take shape in vibrant colors, dynamic performances, and innovative designs.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                {disciplines.map(d => {
                                    const Icon = d.icon;
                                    return (
                                        <div key={d.name} className="flex items-center gap-2 bg-muted px-4 py-2 rounded-full">
                                            <Icon className="w-5 h-5 text-primary" />
                                            <span className="font-medium text-foreground">{d.name}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </section>
                    </AnimateOnScroll>

                    <AnimateOnScroll>
                         <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Design Teardown & Exhibition</h3>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    The Design Exhibition showcases creativity, problem-solving, and hands-on experimentation across a range of projects—from digital media to product design and everything in between.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    Design teardowns ignite creativity by transforming everyday products into sources of inspiration, revealing hidden engineering choices and innovative problem-solving strategies beneath the surface.
                                </p>
                            </div>
                             <div className="grid grid-cols-2 gap-4">
                                {galleryImages.map((image, index) => (
                                    <div key={index} className="relative h-48 rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.hint}
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll>
                         <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="lg:order-last">
                                <h3 className="text-3xl font-headline font-bold text-primary mb-4">Visual Arts Exhibition</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    During the Visual Arts exhibition, students showcase their artistic journey—exploring painting, sculpture, drawing, and mixed media—to express ideas, emotions, and perspectives. Each piece is a reflection of curiosity, skill, and personal voice, demonstrating how creativity transforms thought into visual storytelling.
                                </p>
                            </div>
                             <div className="grid grid-cols-2 gap-4">
                                {visualArtsGallery.map((image, index) => (
                                    <div key={index} className="relative h-48 rounded-xl overflow-hidden shadow-lg group">
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={image.hint}
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>

                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">A Testament to Courage</h3>
                            <p className="mt-2 text-muted-foreground max-w-3xl mx-auto">
                                The showcase is a testament to our students' courage to create, experiment, and share their unique voice with the school community. Every piece tells a story of commitment, exploration, and growth—highlighting not just what students have learned, but who they are becoming.
                            </p>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
