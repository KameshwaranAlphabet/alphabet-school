"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Users, Handshake, Mail, MapPin, Building, Utensils, ShoppingCart, Sun } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import placeholderImages from '@/lib/placeholder-images.json';

const chennaiGuideItems = [
    {
        icon: Building,
        title: "Neighborhoods",
        description: "Discover family-friendly areas with great amenities."
    },
    {
        icon: Utensils,
        title: "Local Cuisine",
        description: "A guide to the best local restaurants and must-try dishes."
    },
    {
        icon: ShoppingCart,
        title: "Shopping & Markets",
        description: "Find everything from modern malls to traditional markets."
    },
    {
        icon: Sun,
        title: "Weekend Getaways",
        description: "Explore nearby beaches, temples, and cultural sites."
    }
];

export default function RelocatingContent() {
    const { familiesRelocatingHero, gettingInvolvedHero, chennaiGuide } = placeholderImages;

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FEnrollment%2FFamilies%20Relocating%20Header.jpg?alt=media&token=bf9ba18f-6e7b-425f-9c8c-7a000de6f56e"}
                        alt="Families Relocating"
                        fill
                        sizes="100vw"
                        className="object-cover object-top"
                        priority
                        data-ai-hint={""}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                            Families Relocating
                        </h1>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                A Smooth Transition for Every Family
                            </h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our school is home to families from around the world, many of whom have experienced relocation themselves. We understand the challenges and excitement of moving to a new city, and we are here to ensure your family's transition is as smooth as possible. From orientation programs to a welcoming parent network, we make sure every family feels connected, and students adjust quickly both academically and socially.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* PVC Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FFamilies%20Relocating%2FGetting%20Involved.webp?alt=media&token=e83f213a-71c4-4665-a81f-f5ed2d62c4a6"}
                                    alt="Parent Volunteer Committee"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint="parents community meeting"
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">Parent Volunteer Committee Corner</h2>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        Welcome to our school community! — a place where families, students and staff come together to create an environment that feels warm, inclusive and full of possibility. Whether you’re settling into a new city or simply beginning a new chapter in your child’s education, we are here to help you feel at home every step of the way.
                                    </p>
                                    <p>
                                        Our Parent Volunteer Committee (PVC) is a friendly, open group of parents who work collaboratively to support school life in meaningful and joyful ways. We believe that when families participate in the school community, it enriches the experience for everyone.
                                    </p>
                                    <Button asChild className="mt-4" variant="outline">
                                        <Link href="/getting-involved">Learn More About Getting Involved</Link>
                                    </Button>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Welcome to Chennai Guide */}
                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-headline font-bold text-primary">Welcome to Chennai Guide</h2>
                                <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                    To help you settle in, our community has put together some tips and guides for exploring your new city.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {chennaiGuideItems.map((item, index) => (
                                    <AnimateOnScroll key={item.title} delay={index * 100}>
                                        <Card className="bg-card shadow-lg h-full text-center p-6 border-b-4 border-accent transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                            <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                                <item.icon className="h-8 w-8 text-accent" />
                                            </div>
                                            <h3 className="font-semibold text-lg text-foreground mb-2">{item.title}</h3>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </Card>
                                    </AnimateOnScroll>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Contact CTA */}
                    <AnimateOnScroll>
                        <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col items-center justify-center gap-4">
                           <h3 className="text-2xl font-bold text-primary">Questions About Relocating?</h3>
                           <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                Our admissions team and PVC are here to help. Contact us for personalized support and information about joining our school from abroad.
                           </p>
                           <Button asChild size="lg" className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                              <a href="mailto:pvc@alphabet.school">
                                <Mail className="mr-2 h-4 w-4" /> Email the PVC
                              </a>
                           </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
