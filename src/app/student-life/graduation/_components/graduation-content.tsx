
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, GraduationCap, Quote, Plus } from 'lucide-react';
import React, { useState } from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments1.webp?alt=media&token=b8b74967-b690-445d-862f-1f03003764e4", hint: placeholderImages.graduationGallery1.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments2.webp?alt=media&token=b98cfc98-69eb-4a52-9f56-957548c85a45", hint: placeholderImages.graduationGallery2.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments3.webp?alt=media&token=543a5d3f-43a9-488e-b307-7837b58d2976", hint: placeholderImages.graduationGallery3.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments4.webp?alt=media&token=be8cf163-6e50-4d6f-b3ca-693987a5bb50", hint: placeholderImages.graduationGallery4.hint },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments5.webp?alt=media&token=8a94076d-0f75-4f91-ae9c-0d8acc469deb", hint: "student receiving award" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments6.webp?alt=media&token=f2333ff3-eba3-4148-b0d4-da72a248cdf0", hint: "graduate smiling" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments7.webp?alt=media&token=377ff6ea-7929-4da1-82a9-20d41ec60699", hint: "graduates together" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments8.webp?alt=media&token=02ee6795-545b-4615-a4b2-ab98b9346252", hint: "student receiving diploma" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments9.webp?alt=media&token=d3f038d8-1b5e-499a-8afa-e65e36c26fc9", hint: "graduate receiving award" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments10.webp?alt=media&token=582b368f-0271-47be-b4a3-f992e02e8ebf", hint: "graduates posing" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FProud%20Moments11.webp?alt=media&token=4c9d77d3-6311-4576-93a3-fc6e48a3335a", hint: "graduation speech" },
];

export default function GraduationContent() {
    const { graduationHero } = placeholderImages;
    const title = "Graduation";
    const [visibleCount, setVisibleCount] = useState(4);

    const handleViewMore = () => {
        setVisibleCount(prevCount => prevCount + 4);
    };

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FGraduation%20(1).jpg?alt=media&token=1b5d86f2-b2c4-4dc4-aca7-bd0dca9394f8"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"graduation day"}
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

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <Quote className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                            <blockquote className="text-xl md:text-2xl font-serif text-foreground leading-relaxed italic">
                                “You are future record-breakers and world travelers… future volunteers and philanthropists... future winners and future leaders. I’m here to tell you... from the other side of graduation... that leaving a familiar world behind and finding new ones is incredibly, deeply, wonderfully exciting.”
                            </blockquote>
                            <p className="text-md text-muted-foreground font-semibold text-right mt-4">- An excerpt from Roger Federer’s 2024 commencement address</p>
                        </section>
                    </AnimateOnScroll>

                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FGraduation%2FA%20Milestone%20of%20Achievement.jpg?alt=media&token=846cb409-bd45-4bb4-a81c-3a77cc19d7be"
                                    alt="Graduation ceremony with students in robes"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint="graduation ceremony students"
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-4">A Milestone of Achievement</h2>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        Graduation marks a defining moment in the journey of our DP2 students—a culmination of years of hard work, resilience, and personal growth. It is a celebration of achievements, both academic and personal, and a proud acknowledgment of the courage, determination, and perseverance each student has demonstrated throughout their IB journey.
                                    </p>
                                    <p>
                                        Beyond diplomas and awards, Graduation is a tribute to the character, vision, and leadership these young adults carry forward into the world. It is a day of joy, nostalgia, and hope—a powerful reminder that while this chapter closes, the journey of learning, discovery, and impact is only beginning.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    <section>
                         <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Proud Moments</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {galleryImages.slice(0, visibleCount).map((image, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <motion.div 
                                        whileHover={{ scale: 1.05 }}
                                        className="relative h-80 w-full rounded-xl overflow-hidden shadow-lg group"
                                    >
                                        <Image
                                            src={image.src}
                                            alt={image.hint}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            data-ai-hint={image.hint}
                                        />
                                    </motion.div>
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

                </div>
            </div>
        </div>
    );
}
