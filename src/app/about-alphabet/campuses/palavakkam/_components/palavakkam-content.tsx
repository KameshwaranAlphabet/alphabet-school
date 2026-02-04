"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { School, Sparkles, ArrowRight, BookOpen, ShieldCheck, Dumbbell, Flower, MapPin, Plus } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import placeholderImages from '@/lib/placeholder-images.json';

const galleryImages = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FDP%20CPS.webp?alt=media&token=b5cbe760-0178-42c0-a77b-126008d05fa0", hint: "children playing sandpit" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FDSC08232.webp?alt=media&token=35d073d6-ea4f-450a-91a6-3644aad63cc4", hint: "colorful classroom interior" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FDSC08338.webp?alt=media&token=7d92f6ad-50f6-4e2e-a746-15949f1c2411", hint: "child on play gym" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FDSC08351.webp?alt=media&token=c679e933-ea0d-4904-8caf-904c52261e37", hint: "children in garden" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FDSC08966.webp?alt=media&token=3954ef86-8206-44cb-902d-4e74008bf90d", hint: "hands on learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FExplorers%20annimal%20pet%20-%20show%20%26%20tell.webp?alt=media&token=eaa53b6b-870b-4f58-9393-1792aa21d453", hint: "creative art project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FGrade%201%20-community%20workers.webp?alt=media&token=8fb52d80-1d7f-468d-8c4b-4158fa45a43c", hint: "teacher with student" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FGrade%201%20-community%20workers1.webp?alt=media&token=ec75d9ac-3770-4c5f-9663-9ab549511804", hint: "children in circle" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FGrade%2011%20Design%20%26%20Tech%20-%20guest%20lecture.webp?alt=media&token=794f67b9-6d1c-4f38-935d-5d5d0a6d873a", hint: "play based learning" },
    { src: "http://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FGrade%2012%20refraction.webp?alt=media&token=84b8c542-6973-4f1f-b19c-05e8f56eca51", hint: "creative art project" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FGrade%204%20-Class%20constitition%20(35).webp?alt=media&token=3b85d4cf-6330-47c7-b5b5-a60cfda23ddb", hint: "teacher with student" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FIMG_3414.webp?alt=media&token=e09a4687-9a08-4970-baf8-6059dda29c0a", hint: "children in circle" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2FSchool%20captains.webp?alt=media&token=f0cf2b70-f854-4c41-bc49-8aeff747e933", hint: "play based learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FGlimpse%2Fgraduation.webp?alt=media&token=cd70448a-c14b-4679-a167-af7d04878076", hint: "children in circle" }
];

const alphabet = "aLphabet".split("");

const GlobalCommunityTitle = () => {
    const ref = useRef<HTMLHeadingElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    
    const containerVariants = {
        animate: { transition: { staggerChildren: 0.1 } },
    };

    const wordVariants = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 10 } },
    };

    return (
        <motion.h2 
            ref={ref}
            className="text-3xl md:text-4xl font-serif italic text-primary mb-6 text-center"
            variants={containerVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
        >
            {"A Global Learning Community".split(" ").map((word, index) => (
                <motion.span
                    key={index}
                    className="inline-block mr-3"
                    variants={wordVariants}
                >
                    {word}
                </motion.span>
            ))}
        </motion.h2>
    );
};

const GallerySection = () => {
    const [visibleCount, setVisibleCount] = useState(4);

    const handleViewMore = () => {
        setVisibleCount(prevCount => Math.min(prevCount + 4, galleryImages.length));
    };

    return (
        <section className="py-12 w-full">
            <AnimateOnScroll className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Glimpse of Our Campus</h2>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {galleryImages.slice(0, visibleCount).map((image, index) => (
                    <AnimateOnScroll key={index} delay={index * 100}>
                        <div className="relative h-48 w-full rounded-xl overflow-hidden shadow-lg group">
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


export default function PalavakkamContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FPalavakkam%20Campus%20Header.jpg?alt=media&token=afad40ee-00f4-4d15-ac19-49334478829f", hint: "modern school campus architecture" };
    
    const infraImages = [
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fcafeteria_infra6.webp?alt=media&token=498c8aa5-5106-4912-afc2-78b695a4f545", hint: "library with bookshelves" },
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fpalavakam%20infra5.jpeg?alt=media&token=ce5ecc1f-12b8-4f2f-9bb8-ff2257d52f8c", hint: "modern science lab" },
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fpalavakkam%20Infra1.jpeg?alt=media&token=71737090-47f7-4cf3-abcf-4d28267a606c", hint: "auditorium with stage" },
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fpalavakkam%20infra2.jpeg?alt=media&token=f62cd72b-7d4f-407e-b5f7-fff5cae2dab7", hint: "indoor basketball court" },
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fpalavakkam%20infra3.jpg?alt=media&token=a92f2e93-911f-45d4-9240-d9279e274cfa", hint: "cafeteria " },
        { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FInfra%2Fpalavakkam%20infra4.jpeg?alt=media&token=bc7d5c2b-8e63-4c0b-bdb5-9cfd78631d5d", hint: "indoor basketball court" }
    ];
    
    const holisticImages = [
        {
            icon: Flower,
            title: "Beyond Academics",
            description: "An organic garden, breakout spaces, and playgrounds spark imagination. A cafeteria fosters connection and collaborative learning over nutritious, freshly prepared meals.",
            image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FHolistic%20Experience%2FLearners%20chocolate%20making.jpg?alt=media&token=68bc3919-e307-4f40-aeeb-51bb2199a4ba",
            imageHint: "children in school garden",
        },
        {
            icon: ShieldCheck,
            title: "Safety & Wellbeing",
            description: "A fully air-conditioned environment, an on-site infirmary staffed by Apollo Hospital-trained professionals, and carefully monitored transport with GPS, CCTV, and trained caregivers ensure student safety.",
            image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPalavakkam%20Campus%2FHolistic%20Experience%2FSafety%20%26%20Welbeing.webp?alt=media&token=ec4923d9-f15a-4b32-8b5b-4654c78b7e7b",
            imageHint: "school bus with children",
        },
    ]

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
                        alt="Palavakkam Campus"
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
                                Palavakkam Campus
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <GlobalCommunityTitle />
                            <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
                               <p>At the heart of our vision for a global learning community stands the Palavakkam campus—a dynamic space where education goes far beyond classrooms. From our tiniest learners in Toddlers to young adults stepping into the world after Grade XII, every child here is nurtured, challenged, and empowered to take ownership of what, why, and how they learn. This is not just a campus; it is a living, breathing environment designed to inspire curiosity, creativity, and confidence.</p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Infrastructure Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-5 gap-12 items-center">
                            <div className="lg:col-span-3">
                                <h3 className="text-2xl font-bold text-primary mb-4">World-Class Infrastructure</h3>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        Spread across 60,000 square feet, this campus brings together world-class infrastructure and an atmosphere that fuels growth in every direction. 25,000 square feet are dedicated to sports alone, with a turf football field, cushioned basketball courts, and open spaces that keep children active and engaged.
                                    </p>
                                    <p>
                                        Within its walls, IT and wifi-enabled classrooms, responsive designs, and state-of-the-art science laboratories blend seamlessly with performing arts arenas, visual arts, design and music, and a library stocked with 30,000 books—an inexhaustible treasure trove of knowledge.
                                    </p>
                                </div>
                            </div>
                             <div className="lg:col-span-2">
                                <Carousel
                                    plugins={[Autoplay({ delay: 3000, stopOnInteraction: true })]}
                                    className="w-full"
                                    opts={{ loop: true }}
                                >
                                    <CarouselContent>
                                        {infraImages.map((image, index) => (
                                            <CarouselItem key={index}>
                                                <div className="relative h-96 w-full rounded-xl overflow-hidden shadow-lg">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.hint}
                                                        fill
                                                        sizes="(max-width: 1024px) 50vw, 33vw"
                                                        className="object-cover"
                                                        data-ai-hint={image.hint}
                                                    />
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
                                    <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
                                </Carousel>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Holistic Experience Section */}
                     <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">A Holistic Experience</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {holisticImages.map((item, index) => (
                                <AnimateOnScroll key={item.title} delay={index * 100}>
                                     <div className="relative rounded-2xl shadow-lg overflow-hidden h-80 group">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            data-ai-hint={item.imageHint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                        <div className="absolute bottom-0 left-0 p-6 text-white">
                                             <div className="flex items-center gap-3 mb-2">
                                                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm border border-white/20">
                                                    <item.icon className="h-6 w-6 text-white" />
                                                </div>
                                                <h3 className="text-2xl font-bold drop-shadow-md">{item.title}</h3>
                                            </div>
                                            <p className="text-sm text-white/90 drop-shadow-sm max-w-md">{item.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>


                    {/* Photo Gallery Section */}
                    <GallerySection />

                    {/* Google Map Section */}
                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Location</h2>
                                <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">Find your way to our Palavakkam campus.</p>
                            </div>
                            <div className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-xl border">
                                <iframe
                                    src="https://maps.google.com/maps?q=aLphabet%20International%20School%20Palavakkam&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="aLphabet International School - Palavakkam Campus Location"
                                ></iframe>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Call to Action Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <Sparkles className="h-12 w-12 text-accent mx-auto mb-4" />
                                <h3 className="text-2xl font-bold text-primary">Discover the Difference Firsthand</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    The Palavakkam campus is a community where children thrive. We invite you to experience it for yourself.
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
