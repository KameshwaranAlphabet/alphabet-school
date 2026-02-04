

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Medal, Heart, Users, Calendar, Camera, ArrowRight } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React from 'react';
import { motion } from 'framer-motion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";


const clubPillars = [
    {
        icon: Users,
        title: "Community",
        description: "Join a vibrant group of runners to connect, train, and cheer each other on."
    },
    {
        icon: Heart,
        title: "Well-being",
        description: "Promote a healthy, active lifestyle through the joy of running and regular group activities."
    },
    {
        icon: Medal,
        title: "Spirit",
        description: "Build school spirit and create lasting memories through shared effort, training, and fun runs."
    }
];

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club%2FRunClub1.jpg?alt=media&token=4bc106ec-2fc5-47e2-b6c4-99949fb8a281", hint: "runners stretching" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club%2FRunClub2.jpg?alt=media&token=8162b883-e209-475f-8653-362c3c274ed3", hint: "group of runners" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club%2FRunClub3.jpg?alt=media&token=1a58865e-a7ff-4b17-8c7a-66a50ebdcdd7", hint: "runner tying shoes" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club%2FRunClub4.jpg?alt=media&token=73a66e1c-d0f8-4156-8ffb-e9f30fbfd1ad", hint: "running club members" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club%2FRunClub5.jpg?alt=media&token=feea4d23-da2e-42c8-b20a-aabe08e550f7", hint: "runners at finish line" }
];

export default function AlphabetRunClubContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FaLphabet%20Run%20Club.jpg?alt=media&token=efe23da5-6420-464d-9565-fc37f3778efe", hint: "people running marathon" };
    const title = "aLphabet Run Club";

    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    );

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
                        src={heroImage.src}
                        alt={title}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A Stride Toward Unity &amp; Well-being</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                aLphabet Run Club is more than just a running group—it's a celebration of endurance, spirit, and togetherness. Open to students, staff, and families, our club turns every step into a stride toward unity and well-being.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {clubPillars.map((pillar, index) => (
                                <AnimateOnScroll key={pillar.title} delay={index * 150}>
                                    <div className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                                        <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                            <pillar.icon className="h-10 w-10 text-accent" />
                                        </div>
                                        <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                                        <p className="text-muted-foreground text-sm flex-grow">{pillar.description}</p>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    <section>
                         <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Club in Action</h2>
                        </AnimateOnScroll>
                         <AnimateOnScroll>
                           <Carousel
                                plugins={[plugin.current]}
                                className="w-full max-w-5xl mx-auto"
                                onMouseEnter={plugin.current.stop}
                                onMouseLeave={plugin.current.play}
                                opts={{
                                    align: "start",
                                    loop: true,
                                }}
                            >
                                <CarouselContent>
                                    {galleryImages.map((image, index) => (
                                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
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
                            <Calendar className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Join the Club!</h3>
                            <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                                Stay tuned for more information on meeting times, upcoming fun runs, and how you can be a part of this exciting community.
                            </p>
                             <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                               <Link href="/contact-us?message=I'm%20interested%20in%20joining%20the%20aLphabet%20Run%20Club!">
                                    Contact Us for Details <ArrowRight className="ml-2 h-4 w-4" />
                               </Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
