"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Clapperboard, Drama, Mic, Music, Sparkles, Users, Plus } from 'lucide-react';
import React, { useState } from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FGallery%2FstudentGallery1.jpg?alt=media&token=ee289bef-4a69-4333-a272-d6543607202d", hint: placeholderImages.beyondTheStageGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FGallery%2FstudentGallery2.jpg?alt=media&token=e22c40ca-430a-4590-b003-f735b202e6e6", hint: placeholderImages.beyondTheStageGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FGallery%2FstudentGallery3.jpg?alt=media&token=282dd898-a822-4196-b921-7e8d6483b72b", hint: placeholderImages.beyondTheStageGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FGallery%2FstudentGallery4.jpg?alt=media&token=dfcaa034-59dc-40f1-979c-aa41f059d745", hint: placeholderImages.beyondTheStageGallery4.hint },
];

export default function StudentLedPerformanceContent() {
    const { flashMobImage, peerMentorshipImage } = placeholderImages;
    const title = "Student-led Performances";
    const [visibleImages, setVisibleImages] = useState(4);

    const handleViewMore = () => {
        setVisibleImages(prevCount => Math.min(prevCount + 4, galleryImages.length));
    };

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances.jpg?alt=media&token=05af92e7-5c7d-4746-af5b-1ed4a9ab9438"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"student stage"}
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
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">The Unforgettable Energy of Student Initiative</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                At aLphabet, performance isn't just for the big stage. It's in the spontaneous moments of joy and creativity that our students bring to campus life every day.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section className="space-y-16">
                        <AnimateOnScroll>
                            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg">
                                    <Image
                                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FMentorship%20Through%20Arts%20(1).jpg?alt=media&token=4f7f9a08-ee50-4e1b-8156-985cf9bc130d"}
                                        alt="Flash Mobs"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={flashMobImage.hint}
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <Music className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary">Spontaneous Celebrations</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">Flash mobs of dance and music burst into shared spaces with joyful spontaneity, turning ordinary moments into unforgettable celebrations. These student-led performances energize the community, spreading unity, excitement, and school spirit through rhythm and movement.</p>
                                </div>
                            </div>
                         </AnimateOnScroll>
                         <AnimateOnScroll>
                            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                <div className="relative h-80 rounded-2xl overflow-hidden shadow-lg md:order-last">
                                    <Image
                                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FStudent-led%20Performances%2FSpontaneous%20Celebrations%20(1).jpg?alt=media&token=1e8d3783-ff07-4c7b-b969-ec3509d3fdd8"}
                                        alt="Peer Mentorship"
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={peerMentorshipImage.hint}
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-primary/10 p-3 rounded-full">
                                            <Users className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary">Mentorship Through Arts</h3>
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">Our senior students also take the stage as mentors, teaching music, dance, and performing arts to their peers, fostering a culture of shared learning and leadership.</p>
                                </div>
                            </div>
                         </AnimateOnScroll>
                    </section>
                    
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                           <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Gallery of Spontaneity</h2>
                       </AnimateOnScroll>
                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                           {galleryImages.slice(0, visibleImages).map((image, index) => (
                               <AnimateOnScroll key={index} delay={index * 100}>
                                   <div className="relative h-80 rounded-xl overflow-hidden shadow-lg group">
                                       <Image
                                           src={image.src}
                                           alt={image.hint}
                                           fill
                                           sizes="(max-width: 640px) 100vw, 50vw"
                                           className="object-cover transition-transform duration-300 group-hover:scale-105"
                                           data-ai-hint={image.hint}
                                       />
                                   </div>
                               </AnimateOnScroll>
                           ))}
                       </div>
                        {visibleImages < galleryImages.length && (
                            <div className="text-center mt-12">
                                <Button onClick={handleViewMore} size="lg">
                                    <Plus className="mr-2 h-5 w-5" />
                                    View More
                                </Button>
                            </div>
                        )}
                    </section>

                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Drama className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Confidence in Every Voice</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                At every level, students are encouraged to express themselves, take risks, and shine through the performing arts, building confidence that extends far beyond the stage.
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
