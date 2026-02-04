
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles, Paintbrush, Music, Drama, MapPin } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { motion } from 'framer-motion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";

const activities = [
    { icon: Music, title: "Music & Dance", description: "Sing, dance, and discover rhythm in our lively music sessions." },
    { icon: Paintbrush, title: "Art Projects", description: "From painting to crafts, campers unleash their inner artist." },
    { icon: Drama, title: "Creative Play", description: "Storytelling and imaginative play that builds confidence and social skills." },
    { icon: Sparkles, title: "Hands-on Discovery", description: "Exploring the world through fun, interactive learning activities." }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery1.jpg?alt=media&token=57d2b75c-e3ed-44fa-90e4-ad90b0ffa3ffhttps://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery1.jpg?alt=media&token=57d2b75c-e3ed-44fa-90e4-ad90b0ffa3ff", hint: "children painting" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery2.jpg?alt=media&token=26d54309-df81-4c0f-a059-1a9aa12b6438", hint: "kids playing games" },
    { src: "http://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery3.jpg?alt=media&token=edf86b55-6f08-4a6b-8d0a-46808f1cdc77", hint: "story time circle" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery4.jpg?alt=media&token=53cc3c52-fe2e-4eea-a85a-f2ac9d325f93", hint: "crafts table children" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery5.webp?alt=media&token=fdb40e27-a85b-47cf-89c9-65c681117e85", hint: "children listening to story" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery6.webp?alt=media&token=26ea1006-0c3b-4c2e-b619-49d1e0dac04f", hint: "kids doing artwork" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery7.webp?alt=media&token=cf4746b3-99b9-4591-b323-a4e5e9346764", hint: "child playing with colors" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery8.webp?alt=media&token=74527bff-b9e6-41d7-bcbc-0ce714f28437", hint: "children in a group" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery9.webp?alt=media&token=c5380217-e2cf-48e9-948a-88fca55b4ed5", hint: "summer camp activity" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FSummer%20Camps%2FSummer-Gallery10.webp?alt=media&token=1edcad50-9e7d-4cae-afdc-defaf43f58cc", hint: "children smiling" }
];

export default function SummerCampsContent() {
    const { summerCampHero } = placeholderImages;
    const title = "Summer Camps";
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FSummer%20Camps.jpg?alt=media&token=33789d68-cf3d-4bf4-8720-94d0988a616e"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"summer fun"}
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
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
                    
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">An Unforgettable Summer Adventure</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                The aLphabet summer camps, held at both the St. Mary's and Palavakkam campuses, are designed for children aged 2–8 years—including little learners from other schools! Packed with fun, creativity, and discovery, our camps offer a variety of activities to make this summer one to remember.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Activities Section */}
                    <section>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {activities.map((activity, index) => (
                                <AnimateOnScroll key={activity.title} delay={index * 100}>
                                    <div className="bg-card p-6 text-center rounded-2xl shadow-lg border-b-4 border-accent h-full">
                                        <div className="inline-block bg-accent/10 p-4 rounded-full mb-4">
                                            <activity.icon className="h-8 w-8 text-accent" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{activity.title}</h3>
                                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* Gallery Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Gallery of Fun</h2>
                        </AnimateOnScroll>
                        <AnimateOnScroll>
                             <Carousel
                                plugins={[plugin.current]}
                                opts={{
                                    align: "start",
                                    loop: true,
                                }}
                                onMouseEnter={plugin.current.stop}
                                onMouseLeave={plugin.current.play}
                                className="w-full max-w-5xl mx-auto"
                            >
                                <CarouselContent className="-ml-4">
                                    {galleryImages.map((image, index) => (
                                        <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                            <div className="p-1">
                                                <div className="relative aspect-video rounded-xl overflow-hidden shadow-lg">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.hint}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        className="object-cover"
                                                        data-ai-hint={image.hint}
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="hidden sm:flex" />
                                <CarouselNext className="hidden sm:flex" />
                            </Carousel>
                        </AnimateOnScroll>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <h3 className="text-2xl font-bold text-primary">Join the Fun!</h3>
                            <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                                Every day is filled with laughter, exploration, and opportunities for children to make friends, build confidence, and create unforgettable summer memories.
                            </p>
                            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                               <Link href="/enrollment/visit-us?message=Interested%20in%20Summer%20Camp%202026%20Enrollment">Enroll Now</Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
