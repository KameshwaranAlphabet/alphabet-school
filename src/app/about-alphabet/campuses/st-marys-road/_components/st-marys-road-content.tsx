"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Sparkles, ArrowRight, Baby, ShieldCheck, Waves, Puzzle, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';


const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc1.webp?alt=media&token=9834f0fb-923b-4020-a3f0-d79eff99cfaa", hint: "children playing sandpit" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc2.webp?alt=media&token=a9c10a1d-04b3-41da-9cdb-593501f9fbfd", hint: "colorful classroom interior" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc3.webp?alt=media&token=bf1b6c88-dea2-4e65-afd5-7edded7587a4", hint: "child on play gym" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc4.webp?alt=media&token=7d8bae76-7f60-4b50-9afd-9e783d8c5fd7", hint: "children in garden" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc5.webp?alt=media&token=3049ad3a-4a46-4784-b3c9-d83d479b13ee", hint: "hands on learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc6.webp?alt=media&token=d3c7aa83-3b8b-42ef-915e-6f86fa3c863e", hint: "creative art project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc7.webp?alt=media&token=786789bc-15a6-4843-b8d5-34177ef05ea5", hint: "teacher with student" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc8.webp?alt=media&token=c997e741-829b-48bc-abe5-358d2484012e", hint: "children in circle" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FGlimpse%2Fsmc9.webp?alt=media&token=8dfa6154-08fd-4557-8d2c-35fc4bb41f71", hint: "play based learning" }
];

const GallerySection = () => {
    const [visibleCount, setVisibleCount] = useState(5);

    const handleViewMore = () => {
        setVisibleCount(galleryImages.length);
    };

    return (
        <section className="py-12 w-full">
            <AnimateOnScroll className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Glimpse of Our Campus</h2>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {galleryImages.slice(0, visibleCount).map((image, index) => (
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
            {visibleCount < galleryImages.length && (
                <div className="text-center mt-12">
                    <Button onClick={handleViewMore} size="lg">
                        <Plus className="mr-2 h-5 w-5" />
                        View More
                    </Button>
                </div>
            )}
        </section>
    );
};


const playSpaces = [
    { 
        icon: Waves, 
        title: "Splash Pool & Sandpit", 
        description: "A white-sand toned sandpit and a splash pool with an advanced filtration system for sensory play.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FDiscovery%2FSplash_Pool.webp?alt=media&token=75d3e5fd-ed1e-486b-b839-1e2479e03c3b",
        imageHint: "children splash pool"
    },
    { 
        icon: Baby, 
        title: "Play Gym & Garden", 
        description: "A colorful, cushioned play gym and a fresh grass-padded garden that invites creativity and movement.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FDiscovery%2FPlay%20Gym%20%26%20Garden.webp?alt=media&token=fdf53cf5-fe53-43d0-a663-4a2e304027b7",
        imageHint: "indoor play gym"
    },
    { 
        icon: Puzzle, 
        title: "Creative Corners", 
        description: "Indoor puzzle zones, book corners, and art-filled spaces inspire children to think, create, and express themselves.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FDiscovery%2FCreative%20Corners.webp?alt=media&token=0fa15c80-9a1c-4210-bdbc-6a00b25b4ffe",
        imageHint: "children reading books"
    },
];

export default function StMarysRoadContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FSt.%20Mary%E2%80%99s%20Road%20Campus%20Header.jpg?alt=media&token=3564dfec-c152-4a16-9db6-d2b5ee4e2d09", hint: "St. Mary’s Road Campus hero" };
    const [isFront, setIsFront] = useState(true);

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
                    src={heroImage.src}
                    alt="St. Mary's Road Campus"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                    data-ai-hint={heroImage.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <h1 className="text-4xl md:text-5xl font-headline font-bold drop-shadow-md tracking-tight">
                            St. Mary’s Road Campus
                        </h1>
                    </div>
                </div>
                </motion.div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
                     <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                             <div className="relative h-[500px]" onClick={() => setIsFront(!isFront)}>
                                <motion.div 
                                    className="absolute top-0 left-0 w-2/3 h-2/3 rounded-2xl overflow-hidden shadow-xl cursor-pointer"
                                    initial={{ opacity: 0, x: -50, rotate: -5 }}
                                    whileInView={{ opacity: 1, x: 0, rotate: -5 }}
                                    transition={{ type: 'spring', stiffness: 100 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    animate={{ zIndex: isFront ? 10 : 5, scale: isFront ? 1 : 0.9, x: isFront ? 0 : -20, y: isFront ? 0 : 20 }}
                                >
                                    <Image
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FAdventure%20Begins%2FAdvanture%20Begins%202.webp?alt=media&token=03a78459-0f97-41aa-8e50-3139b4482290"
                                        alt="Child in a playful learning environment"
                                        fill
                                        sizes="(max-width: 768px) 60vw, 30vw"
                                        className="object-cover"
                                        data-ai-hint="child playing classroom"
                                    />
                                </motion.div>
                                <motion.div 
                                    className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-2xl overflow-hidden shadow-2xl border-4 border-background cursor-pointer"
                                    initial={{ opacity: 0, x: 50, rotate: 3 }}
                                    whileInView={{ opacity: 1, x: 0, rotate: 3 }}
                                    transition={{ type: 'spring', stiffness: 100 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    animate={{ zIndex: isFront ? 5 : 10, scale: isFront ? 0.9 : 1, x: isFront ? 20 : 0, y: isFront ? -20 : 0 }}
                                >
                                    <Image
                                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FAdventure%20Begins%2FAdvanture%20Begins%201.webp?alt=media&token=4b563d7d-647a-4f81-a35c-3dbf7f3d56f3"
                                        alt="Child engaged in hands-on learning"
                                        fill
                                        sizes="(max-width: 768px) 70vw, 35vw"
                                        className="object-cover"
                                        data-ai-hint="child hands on learning"
                                    />
                                </motion.div>
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-serif italic text-primary mb-6">
                                    Where the Adventure Begins
                                </h2>
                                <div className="text-muted-foreground leading-relaxed space-y-4">
                                   <p>A child’s first steps into education should feel like an adventure—never an obligation. The St. Mary’s Road campus is where the aLphabet journey begins, from Mom & Me through Learners. Designed to spark imagination and nurture curiosity, it is a safe, stimulating, and vibrant space where play is the heartbeat of learning. Classrooms ring with laughter, ideas, and exploration, creating an environment where joy and inquiry go hand in hand.</p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                             <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Purposefully Designed for Discovery</h2>
                             <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">Our youngest learners discover the world through spaces that invite creativity, movement, and expression.</p>
                         </AnimateOnScroll>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {playSpaces.map((space, index) => (
                                <AnimateOnScroll key={index} delay={index * 150}>
                                    <div className="bg-card rounded-2xl shadow-lg border h-full text-center overflow-hidden group">
                                        <div className="relative h-56 w-full">
                                            <Image 
                                                src={space.image}
                                                alt={space.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                data-ai-hint={space.imageHint}
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="inline-block bg-accent/10 p-3 rounded-full mb-4 -mt-12 relative z-10 border-4 border-card">
                                                <space.icon className="h-6 w-6 text-accent" />
                                            </div>
                                            <h3 className="text-xl font-semibold text-foreground mb-2">{space.title}</h3>
                                            <p className="text-sm text-muted-foreground">{space.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                             ))}
                         </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <section className="bg-primary/5 p-8 rounded-2xl border grid md:grid-cols-2 gap-8 items-center">
                            <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
                                <Image
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FSt.%20Mary%E2%80%99s%20Campus%2FDiscovery%2FFreedom%20with%20care.webp?alt=media&token=d20eeb35-3b6a-43b6-ae50-7c38744a4b8b"
                                    alt="Freedom with Care"
                                    fill
                                    className="object-cover object-top"
                                    data-ai-hint="teacher guiding child"
                                />
                            </div>
                            <div className="md:col-span-1">
                                <h3 className="text-2xl font-bold text-primary mb-3">Freedom with Care</h3>
                                <p className="text-muted-foreground">Every inch of the campus balances freedom with care. Trained caregivers and teachers ensure that each child is supported, while strict safety measures—from CCTV-monitored hallways to supervised pick-ups—give parents complete peace of mind. At St. Mary’s Road, learning is playful, safe, and deeply human — a joyful beginning to a lifelong love of learning.</p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Photo Gallery Section */}
                    <GallerySection />
                    
                    {/* Google Map Section */}
                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Location</h2>
                                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Find your way to our St. Mary's Road campus.</p>
                            </div>
                            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl border">
                                <iframe
                                    src="https://maps.google.com/maps?q=aLphabet%20International%20School,178,%20St%20Marys%20Rd,%20Vidhya%20Thirtha%20Nagar,%20Abiramapuram,%20Chennai,%20Tamil%20Nadu%20600018&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="aLphabet International School - St. Mary's Road Campus Location"
                                ></iframe>
                            </div>
                        </section>
                    </AnimateOnScroll>


                    {/* Call to Action Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-primary">Experience the Wonder Firsthand</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    The best way to understand the magic of our St. Mary's Road campus is to see it for yourself. Schedule a tour to explore our spaces and meet our team.
                                </p>
                           </div>
                            <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                               <Link href="/enrollment/visit-us">Schedule a Visit <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}

    
