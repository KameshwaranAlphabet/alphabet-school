"use client";

import Image from 'next/image';
import { Handshake, Users, Award, Briefcase, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';

const participationPoints = [
    {
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FGetting%20Involved%2FParent-Teacher%20Collaboration.webp?alt=media&token=4bd5e4c7-df06-4b95-ba86-91b642a14f12",
        imageHint: "parent teacher discussion",
        title: "Parent-Teacher Conference",
        description: "Our Parent-Teacher Conferences are key moments to strengthen the home-school partnership. Together, we celebrate achievements, set goals, and align on how best to support each learner's journey."
    },
    {
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FGetting%20Involved%2FIn%20the%20Classroom.webp?alt=media&token=cc280b30-d16d-482f-b588-a29358c4843f",
        imageHint: "parent teaching students",
        title: "In the Classroom",
        description: "Parents lead guest sessions that connect directly to our Units of Inquiry, sharing real-world expertise and deepening understanding. From scientists to storytellers - every voice adds a new dimension to our learning community."
    },
    {
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FGetting%20Involved%2FSchool%20Spirit%20%26%20Events.webp?alt=media&token=47f526e4-5ad1-43c9-a53d-bbcb297897f9",
        imageHint: "parents running race",
        title: "School Spirit & Events",
        description: (
            <>
                <p className="mb-2">Our parents bring energy and joy to school life—especially during events like:</p>
                <ul className="list-disc list-inside space-y-1 text-left">
                    <li>Sports Day, where parent races and house shirts ignite pride.</li>
                    <li>The aLphabet Annual Carnival.</li>
                </ul>
            </>
        )
    }
];

export default function GettingInvolvedContent() {
    const { gettingInvolvedHero, parentInternship } = placeholderImages;

    return (
        <div className="-mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FGetting%20Involved%20Header%20(1).jpg?alt=media&token=7bd78f84-ec0b-4e0f-97d5-e4e312c66621"}
                        alt="Parents and teachers collaborating"
                        fill
                        sizes="100vw"
                        className="object-cover -z-10"
                        priority
                        data-ai-hint={gettingInvolvedHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50 -z-10" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Getting Involved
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
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                At aLphabet School, we believe that education thrives when school and home work hand in hand. Our parents are more than supporters—they're partners in learning, mentors, and contributors who bring unique perspectives, talents, and experiences that enrich every corner of school life.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* How Parents Get Involved Section */}
                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">How Parents Get Involved</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                {participationPoints.map((point, index) => (
                                    <AnimateOnScroll key={point.title} delay={index * 100}>
                                        <Card className="bg-card h-full shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden text-left transform hover:-translate-y-1">
                                            <div className="relative h-56 w-full">
                                                <Image
                                                  src={point.image}
                                                  alt={point.title}
                                                  fill
                                                  sizes="(max-width: 768px) 100vw, 33vw"
                                                  className="object-cover"
                                                  data-ai-hint={point.imageHint}
                                                />
                                            </div>
                                            <CardContent className="p-6">
                                                <h3 className="text-xl font-semibold text-foreground mb-3">{point.title}</h3>
                                                <div className="text-sm text-muted-foreground">{point.description}</div>
                                            </CardContent>
                                        </Card>
                                    </AnimateOnScroll>
                                ))}
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Internship Program Section */}
                    <AnimateOnScroll>
                        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border mt-16">
                            <div className="grid lg:grid-cols-2 gap-8 items-center">
                                <div className="relative h-64 md:h-80 rounded-xl overflow-hidden">
                                    <Image 
                                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FGetting%20Involved%2FParent-Led%20Internship.webp?alt=media&token=84a6307e-d9cf-4747-b589-b7978ff68b77"}
                                        alt="Student in a professional internship setting"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover"
                                        data-ai-hint={parentInternship.hint}
                                    />
                                </div>
                                <div className="lg:col-span-1">
                                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">Parent-Led Internship & Shadowing Program (Grades 9-12)</h2>
                                    <p className="text-muted-foreground text-base mb-4">
                                        For our senior learners, parents play a powerful role in connecting education to the real world through our Parent Led Internship Program. Opportunities include mentorship, workplace shadowing, workshops, and valuable career talks.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
    