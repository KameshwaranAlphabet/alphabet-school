

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    Heart, HandHelping, Globe, BookHeart, Users, Sparkles, PlayCircle, Star
} from 'lucide-react';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const pypActions = [
    {
        title: "Kindness Journals",
        description: "Fostering a caring community through daily reflection on acts of kindness.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FKindness%20Journals.jpg?alt=media&token=e5d2d4b8-2f10-45ac-acb4-7eba197b3cf7",
        imageHint: "child writing journal"
    },
    {
        title: "Community Cleanups",
        description: "Taking responsibility for our shared spaces with school and local cleanup drives.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FCommunity%20Cleanups.jpg?alt=media&token=842d2a10-6fcf-41b8-a7a8-f14e1504737e",
        imageHint: "children cleaning park"
    },
    {
        title: "Charity Drives",
        description: "Organizing fundraisers and collection drives to support those in need.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FCharity%20Drives.jpg?alt=media&token=b7c2339d-c693-4d61-b94f-e06fd970a246",
        imageHint: "donation collection box"
    },
    {
        title: "Awareness Campaigns",
        description: "Creating posters and presentations to educate others on important social issues.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FAwareness%20Campaigns.png?alt=media&token=c62f13f0-79b8-4a83-9aee-e7c3e89026ac",
        imageHint: "student presentation"
    },
    {
        title: "Sustainability Projects",
        description: "Leading initiatives to promote recycling, composting, and environmental care.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FSustainability%20Projects.jpg?alt=media&token=52239744-2835-4359-a06e-28dc1d6e6c91",
        imageHint: "students with recycling bins"
    },
    {
        title: "Art for a Cause",
        description: "Using creativity to raise funds and awareness for community causes.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FStudents%20Take%20Action%2FIn%20PYP-min%20(1).jpg?alt=media&token=82bfd93a-78fc-4f3b-925e-b8a3884dbbc7",
        imageHint: "student art auction"
    },
];

export default function ServiceAsActionPYPContent() {
    const { serviceAsActionHero } = placeholderImages;
    const title = "Service as Action (PYP)";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%20(1).jpg?alt=media&token=46c43055-8504-4a63-9527-5f3765c9ac97"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"community impact"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <div>
                                <p className="text-lg text-accent font-semibold drop-shadow-md">The aLphabet Difference</p>
                                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                    {title}
                                </h1>
                            </div>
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
                                Service as Action is at the heart of the IB Programme, inspiring students to become proactive, caring leaders who create real impact in their communities. It is an opportunity for them to give back. Through hands-on projects, students explore, design, and implement initiatives that address needs thereby making a difference in the lives of others, reflecting on their actions to deepen understanding and drive meaningful change. These experiences cultivate empathy, responsibility, and a powerful sense of purpose, showing students that their ideas and efforts can transform the world around them.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* PYP Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-4">
                                <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-semibold mb-4">Primary Years Programme</div>
                                <h2 className="text-3xl font-headline font-bold text-primary">Small Actions, Big Impact</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    In the PYP, community service starts close to home — in students’ families, classrooms, and playgrounds — and extends outward to the wider community. At aLphabet, we create learning environments where the curriculum comes alive through real-world experiences, helping students recognize that even small, thoughtful actions can spark meaningful change and build a more caring, connected community.
                                </p>
                                <p className="text-muted-foreground font-semibold">Action can be expressed through participation, advocacy, social justice, social entrepreneurship, conscious lifestyle choices and more! Students are encouraged to reflect on what they can do for themselves to make changes that benefit them as well as what they can do for others.</p>
                            </div>
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FService%20as%20Action%20(PYP)%2FSmall%20Actions%2C%20Big%20Impact-min%20(1)%20(1).jpg?alt=media&token=b2077962-2b05-4dcd-9ab5-f3e832bbd398"
                                    alt="PYP students working on a community project"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint="children working together"
                                />
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Initiatives Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">How Our Students Take Action</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {pypActions.map((action, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg group">
                                        <Image src={action.image} alt={action.title} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={action.imageHint} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6 text-white">
                                            <h3 className="text-xl font-bold drop-shadow-md mb-2">{action.title}</h3>
                                            <p className="text-sm text-white/80 drop-shadow-sm leading-snug">{action.description}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
