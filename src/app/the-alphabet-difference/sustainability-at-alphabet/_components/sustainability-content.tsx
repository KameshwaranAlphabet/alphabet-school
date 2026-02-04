

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Leaf, Recycle, Lightbulb, Globe, Droplets, ThermometerSun, Sprout } from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

const initiatives = [
    {
        icon: Droplets,
        title: "Sewage Treatment Plant",
        description: "Our on-site plant treats wastewater, which is then reused for gardening and maintenance, conserving vital resources and teaching students about the water cycle in action.",
    },
    {
        icon: Lightbulb,
        title: "Solar Panel Installation",
        description: "Harnessing the power of the sun, our upcoming solar panel installation will significantly reduce our carbon footprint and provide a real-world example of renewable energy.",
    },
    {
        icon: Recycle,
        title: "Composting System",
        description: "Our in-house system turns organic waste into nutrient-rich compost for our gardens, demonstrating the power of circular economy principles.",
    },
    {
        icon: Leaf,
        title: "Nursery & Vertical Gardens",
        description: "These living classrooms purify the air and provide hands-on learning opportunities, connecting students with nature and the joy of cultivation.",
    },
    {
        icon: Globe,
        title: "Rainwater Harvesting",
        description: "Every drop matters. Our system captures and stores rainwater for irrigation, instilling a deep respect for natural resources.",
    },
    {
        icon: ThermometerSun,
        title: "Energy-Efficient Climate Control",
        description: "We maintain a comfortable learning environment while minimizing energy use, proving that sustainability can be integrated into daily life.",
    }
];

export default function SustainabilityContent() {
    const { sustainabilityHero } = placeholderImages;
    const title = "Sustainability at aLphabet";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FSustainability%20at%20aLphabet%20(1).jpg?alt=media&token=9272bf13-1d25-4837-87ab-a2d18e503dd2"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"green school"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                            {title}
                        </h1>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                             <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">Educating for a Greener Tomorrow</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                At aLphabet, sustainability isn’t just something we practice — it’s who we are. Every corner of our campus is designed to inspire mindful living and responsible choices. From the way we manage water to how we harness sunlight, every system reflects our belief that caring for the planet begins with everyday actions.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {initiatives.map((item, index) => (
                                <AnimateOnScroll key={item.title} delay={index * 100}>
                                    <motion.div
                                        whileHover={{ y: -5 }}
                                        className="h-full"
                                    >
                                        <Card className="bg-card shadow-lg h-full p-6 transition-all duration-300 hover:shadow-2xl border-b-4 border-transparent hover:border-accent">
                                            <div className="flex items-start gap-4">
                                                <div className="bg-accent/10 p-3 rounded-full mt-1">
                                                    <item.icon className="h-6 w-6 text-accent" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <Sprout className="h-12 w-12 text-accent mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-primary">Vision of a Zero-Carbon Campus</h3>
                            <p className="mt-2 text-muted-foreground max-w-3xl mx-auto">
                                Each of these actions, both big and small, brings us closer to our vision of a zero-carbon future. Sustainability at aLphabet is more than an initiative — it’s a shared journey that encourages our students to think innovatively, act responsibly, and grow into compassionate, environmentally conscious global citizens.
                            </p>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
