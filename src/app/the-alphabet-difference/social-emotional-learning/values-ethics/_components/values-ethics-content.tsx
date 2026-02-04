

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    Heart, Shield, Handshake, GitCommit, Award, Scale, BadgeCheck
} from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const values = [
    { icon: Shield, title: "Integrity", description: "Doing what's right, even when it's hard.", color: "bg-blue-500", text: "text-blue-500" },
    { icon: Heart, title: "Empathy", description: "Understanding and sharing the feelings of others.", color: "bg-pink-500", text: "text-pink-500" },
    { icon: GitCommit, title: "Responsibility", description: "Taking ownership of our actions and commitments.", color: "bg-teal-500", text: "text-teal-500" },
    { icon: Handshake, title: "Respect", description: "Treating everyone with dignity and kindness.", color: "bg-yellow-500", text: "text-yellow-500" },
];

export default function ValuesAndEthicsContent() {
    const { valuesEthicsHero } = placeholderImages;
    const title = "Values & Ethics";

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[105vh] w-full flex items-end justify-start text-white overflow-hidden">
                 <motion.div 
                    layout
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                 >
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FSocial-Emotional%20Learning%2FValues%20%26%20Ethics%20Header%20(2).jpg?alt=media&token=0c9a24f9-1df8-45ed-b9de-470b50758d6c"
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={valuesEthicsHero.hint}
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

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                             <p className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Every generation faces a choice: to follow the crowd or to stand on principle.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                Values and ethics shape that choice — they are the compass for moments when the path isn’t clear. These principles are not abstract ideas — they are lived, practiced, and embedded in the everyday life of our school community.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* New Values Grid Section */}
                    <AnimateOnScroll>
                        <section className="max-w-5xl mx-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {values.map((value, index) => {
                                    const Icon = value.icon;
                                    return (
                                        <motion.div
                                            key={value.title}
                                            initial={{ opacity: 0, y: 50 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, amount: 0.3 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                            whileHover={{ y: -5, scale: 1.02 }}
                                            className="bg-card p-8 rounded-2xl shadow-lg border-b-8"
                                            style={{ borderColor: `hsl(var(--${value.text.replace('text-', '')}))` }}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className={cn("p-3 rounded-full", value.color)}>
                                                    <Icon className="w-8 h-8 text-white" />
                                                </div>
                                                <h2 className={cn("text-2xl font-bold", value.text)}>{value.title}</h2>
                                            </div>
                                            <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </section>
                    </AnimateOnScroll>

                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <BadgeCheck className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">A Challenge to Live by Truth</h3>
                            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                                We challenge students to live these truths daily, to think critically, and to act boldly, shaping a future where character matters as much as credentials.
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
