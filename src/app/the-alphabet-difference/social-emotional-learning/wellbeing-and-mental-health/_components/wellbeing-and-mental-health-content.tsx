

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    HeartPulse, Sun, TrendingUp, Users, HeartHandshake, Mail
} from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

const reminderCategories = [
    {
        category: "Self-Care",
        icon: HeartPulse,
        reminders: [
            "Rest is productive — your brain and body need recovery time.",
            "Taking care of your body is also taking care of your mind.",
            "Disconnecting from screens helps you reconnect with yourself."
        ]
    },
    {
        category: "Perspective",
        icon: Sun,
        reminders: [
            "Doing your best will look different every day.",
            "It’s okay not to be okay sometimes.",
            "Progress matters more than perfection.",
            "You don’t have to have it all figured out right now."
        ]
    },
    {
        category: "Growth",
        icon: TrendingUp,
        reminders: [
            "Mistakes are proof that you’re learning.",
            "Every win matters — celebrate even the small ones.",
            "Comparing yourself to others steals your joy — focus on your own journey."
        ]
    },
    {
        category: "Relationships & Support",
        icon: Users,
        reminders: [
            "Asking for help shows strength, not weakness.",
            "Boundaries are healthy — it’s okay to say no sometimes.",
            "Gratitude and kindness improve your own well-being as much as others’."
        ]
    }
];

export default function WellbeingAndMentalHealthContent() {
    const { wellbeingHero, wellbeingCommittee } = placeholderImages;
    const title = "Wellbeing & Mental Health";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FSocial-Emotional%20Learning%2FWellbeing%20%26%20Mental%20Health%20Header%20(2).jpg?alt=media&token=8b04f295-7826-49e3-b1fb-16e0f2912ebb"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"mental health"}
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
                             <p className="text-lg text-muted-foreground leading-relaxed">
                                In a world where young people face constant pressure and change, mental health and well-being are essential foundations for growth. Our aim at aLphabet is to offer immediate emotional support, empathetic assistance, guidance, mindfulness practices and information to help our learners navigate challenges, make informed decisions and connect them with appropriate resources and interventions, ultimately fostering a healthier, more resilient generation.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Reminders Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Daily Practices for a Lifetime of Strength</h2>
                             <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">Small daily practices can shape a lifetime of strength — here are some of the reminders we live by:</p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {reminderCategories.map((category, index) => (
                                <AnimateOnScroll key={category.category} delay={index * 150}>
                                    <div className="bg-card p-6 rounded-2xl shadow-lg h-full border-t-4 border-accent">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="bg-accent/10 p-3 rounded-full">
                                                <category.icon className="h-6 w-6 text-accent" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-primary">{category.category}</h3>
                                        </div>
                                        <ul className="space-y-3 text-sm text-muted-foreground">
                                            {category.reminders.map((reminder, rIndex) => (
                                                <li key={rIndex} className="flex items-start">
                                                    <span className="text-accent mr-2 mt-1">&#8226;</span>
                                                    <span>{reminder}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* Wellbeing Committee Section */}
                    <AnimateOnScroll>
                        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border">
                            <div className="grid lg:grid-cols-5 gap-8 items-center">
                                <div className="lg:col-span-2 relative h-64 md:h-80 rounded-xl overflow-hidden">
                                     <Image 
                                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FFamilies%20Relocating%2FGetting%20Involved.webp?alt=media&token=e83f213a-71c4-4665-a81f-f5ed2d62c4a6"}
                                        alt="Wellbeing Committee members in discussion"
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                        className="object-cover"
                                        data-ai-hint={wellbeingCommittee.hint}
                                    />
                                </div>
                                <div className="lg:col-span-3">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="bg-primary/10 p-4 rounded-full">
                                            <HeartHandshake className="h-8 w-8 text-primary" />
                                        </div>
                                        <h2 className="text-3xl font-headline font-bold text-primary">
                                            Meet our Well-being Committee
                                        </h2>
                                    </div>
                                    <div className="text-muted-foreground space-y-4">
                                        <p>
                                            This dedicated team brings together teachers, students, and parents to champion a culture of care across the school. Through collaborative initiatives and open dialogue, the committee works to ensure that every member of our community feels supported, heard, and valued.
                                        </p>
                                        <p>
                                            We also have a responsive email helpline in place as well to address the emotional and social needs of our students with care, confidentiality and professionalism.
                                        </p>
                                        <div className="bg-background/50 border-l-4 border-primary/50 p-4 rounded-r-lg mt-4">
                                            <p className="text-sm font-semibold text-primary">Wellbeing committee details</p>
                                            <p className="text-xs text-muted-foreground">Information about our committee members (what, who, etc.) will be shared here shortly.</p>
                                        </div>
                                    </div>
                                    <Button asChild className="mt-6" variant="outline">
                                        <Link href="/contact-us?message=I%20would%20like%20to%20contact%20the%20Wellbeing%20Committee.">
                                            <Mail className="mr-2 h-4 w-4" /> Contact for Support
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
