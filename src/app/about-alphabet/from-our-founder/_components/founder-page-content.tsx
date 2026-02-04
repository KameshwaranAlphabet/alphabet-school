"use client";

import React from 'react';
import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { School, Briefcase, Award, QuoteIcon } from 'lucide-react';
import { IoBookSharp } from "react-icons/io5";
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';


const VisionaryMilestones = () => {
    const milestones = [
        {
            icon: IoBookSharp,
            year: "1980s",
            description: "Pursued a Major in Education and a Montessori Diploma in Kolkata, building the bedrock of her expertise."
        },
        {
            icon: Briefcase,
            year: "1988-2026",
            description: "Gained 38+ years of dedication as an elementary school teacher in a prime Chennai school, honing her craft."
        },
        {
            icon: School,
            year: "2009",
            description: "Moved to Chennai to create a personalized, international learning experience, turning her vision into reality with aLphabet."
        },
        {
            icon: Award,
            year: "2023",
            description: "Honored with a Lifetime Achievement Award for 'Outstanding Individual Achievement and Distinguished Services to the Nation'."
        }
    ];

    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 max-w-4xl">
                <AnimateOnScroll className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary text-center">A Visionary's Journey</h2>
                </AnimateOnScroll>
                
                <div className="relative">
                    <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                    {milestones.map((milestone, index) => (
                        <AnimateOnScroll key={index} className="relative mb-12 last:mb-0">
                            <div className="flex items-center" style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
                                <div className="w-1/2"></div>
                                <div className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-border">
                                    <div className="bg-accent text-accent-foreground p-3 rounded-full shadow-lg">
                                        <milestone.icon className="h-6 w-6" />
                                    </div>
                                </div>
                                <div className="w-1/2">
                                     <motion.div 
                                        whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)" }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                        className={`p-6 bg-card rounded-xl shadow-lg border-l-4 border-accent ${index % 2 === 0 ? 'ml-8' : 'mr-8 text-right'}`}
                                      >
                                        <h3 className="font-bold text-xl text-primary mb-1">{milestone.year}</h3>
                                        <p className="text-muted-foreground">{milestone.description}</p>
                                    </motion.div>
                                </div>
                            </div>
                        </AnimateOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
};


export default function FounderPageContent() {
    const founderImage = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FFrom%20Our%20Founder%2FFounder.webp?alt=media&token=371f0190-cce5-462b-bca2-d93f9240573c";
    const { founderHero } = placeholderImages;
    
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
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FFrom%20Our%20Founder%20Header.jpg?alt=media&token=6129d7c6-5768-4452-b411-7aa61cbd1bd3"
                        alt="From Our Founder"
                        fill
                        sizes="100vw"
                        className="object-cover object-center"
                        priority
                        data-ai-hint={founderHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                From Our Founder
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

             <div className="relative bg-background">
                <div className="container mx-auto px-4 pt-16 md:pt-24">
                    {/* Top Section */}
                    <section className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                        {/* Left Image */}
                        <AnimateOnScroll className="relative flex justify-center items-center">
                            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-8 border-background">
                                <Image 
                                    src={founderImage}
                                    alt="Kavita Saraf, Founder & Head of School"
                                    fill
                                    sizes="(max-width: 768px) 80vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                        </AnimateOnScroll>
                        
                        {/* Right Content */}
                        <AnimateOnScroll>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
                               Kavita Saraf
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                                aLphabet internationaL schooL is the brainchild of Kavita Saraf, an educator whose heart and inspired mind is at the crux of the institution. Her vision to create life-long learners is evident in the carefully and intrinsically designed curriculum and teaching methods rolled out by her remarkable team of teachers.
                            </p>
                        </AnimateOnScroll>
                    </section>

                    {/* Mission & Vision */}
                     <section className="pt-16 pb-16 md:pb-24 max-w-4xl mx-auto">
                        <AnimateOnScroll>
                            <div className="bg-card p-8 rounded-2xl shadow-lg border-l-4 border-primary">
                                <QuoteIcon className="w-12 h-12 text-primary/20 mb-4" />
                                <blockquote className="text-lg font-serif text-muted-foreground leading-relaxed italic">
                                     “Her innate enthusiasm, commitment and passion is also driven by the aLphabet learners who she lovingly calls her babies. She believes that each child teaches her something new every day and her ability to unleash their potential is nothing short of extraordinary. By spending a considerable amount of time in the classrooms as one among the children, Kavita dives straight into the powerful minds surrounding her and their learning abilities.”
                                </blockquote>
                                <p className="text-md text-primary font-semibold text-right mt-4">- Kavita Saraf, Head of School</p>
                            </div>
                        </AnimateOnScroll>
                    </section>
                    
                    {/* Journey Section */}
                    <VisionaryMilestones />
                </div>
            </div>
        </div>
    );
}
