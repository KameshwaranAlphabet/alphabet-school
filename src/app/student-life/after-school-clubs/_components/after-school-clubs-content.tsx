
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    Dumbbell, Paintbrush, Drama, FlaskConical, ArrowRight
} from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const clubCategories = [
    {
        title: "Sports",
        clubs: ["Basketball Club", "Football Club"],
        icon: Dumbbell,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAfter-school%20Clubs%2FSports.png?alt=media&token=fcd56224-d849-4686-a4d6-5d81cf4652b8",
        imageHint: "basketball action shot"
    },
    {
        title: "Arts & Drama",
        clubs: ["Drama Club", "Music Club"],
        icon: Drama,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAfter-school%20Clubs%2FArt%20Drama.jpg?alt=media&token=a875b499-cc49-4c86-9f42-df210b4ab4a6",
        imageHint: "students performing play"
    },
    {
        title: "Academics & STEM",
        clubs: ["Science Club", "Physics & Design Technology Club", "Biology Club", "Chemistry Club", "Math Club", "Coding Club", "Media & Debate"],
        icon: FlaskConical,
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FStudent%20Life%2FAfter-school%20Clubs%2FAcademics%20%26%20STEM.jpg?alt=media&token=85558f30-ca5e-4a62-ad63-374853c0d9ff",
        imageHint: "student robotics project"
    }
];

export default function AfterSchoolClubsContent() {
    const { afterSchoolClubsHero } = placeholderImages;
    const title = "After-school Clubs";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FStudent%20Life%2FAfter-school%20Clubs%20(1).jpg?alt=media&token=4a537012-17ae-49e1-b6e6-2b2e2aa323b1"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={"student activities"}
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
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Opportunities for Discovery</h2>
                             <p className="text-lg text-muted-foreground leading-relaxed">
                                Learning at aLphabet continues beyond the classroom through an engaging Afterschool Clubs Programme held every Tuesday and Thursday. Students across the PYP, MYP, and DP are encouraged to explore their passions, build new skills, and collaborate with peers in dynamic, hands-on environments. These clubs provide a joyful space for creativity, leadership, and personal growth — turning afternoons into opportunities for discovery.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section className="space-y-16">
                         <AnimateOnScroll className="text-center">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Explore Our Clubs</h2>
                        </AnimateOnScroll>

                        {clubCategories.map((category, index) => (
                             <AnimateOnScroll key={category.title}>
                                <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                    <div className={`relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-lg ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                                        <Image
                                            src={category.image}
                                            alt={category.title}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            className="object-cover"
                                            data-ai-hint={category.imageHint}
                                        />
                                    </div>
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <category.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{category.title}</h3>
                                        </div>
                                        <ul className="mt-6 space-y-3">
                                            {category.clubs.map((club) => (
                                                <li key={club} className="flex items-center text-lg text-muted-foreground">
                                                    <ArrowRight className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                                                    <span>{club}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                             </AnimateOnScroll>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}
