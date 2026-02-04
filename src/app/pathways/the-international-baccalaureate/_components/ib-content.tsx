
"use client";

import Image from 'next/image';
import { Lightbulb, Globe, Users, BookCopy, Search, Milestone, ExternalLink, BookOpen, Star, MessageSquare, Heart, Scale, Shield, TrendingUp, RefreshCw, Award, PlayCircle, Brain, Mic, Users2, HeartHandshake } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import Link from 'next/link';
import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import { Button } from '@/components/ui/button';

const skills = [
    { name: "Thinking Skills", icon: Brain, description: "Analyzing information and challenging assumptions.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2FAboutIBCriticalThinker.jpeg?alt=media&token=07b52ac3-03a6-437b-a606-399123b26b4f", imageHint: "person thinking puzzle" },
    { name: "Communication Skills", icon: Mic, description: "Expressing ideas clearly and listening to others.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2FAboutIBconfidentCommunicators.jpeg?alt=media&token=9314699a-9717-414d-a84b-89f2e99a3ea3", imageHint: "person speaking confidently" },
    { name: "Research Skills", icon: Search, description: "Independently investigating topics with academic integrity.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2FAboutIBresearcher.jpeg?alt=media&token=70786951-4700-406c-998c-88d8ab8d703c", imageHint: "student in library" },
    { name: "Social Skills", icon: Users2, description: "Working effectively with others to achieve common goals.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2Fstrongcollaboraters.jpeg?alt=media&token=9e1f7c2b-c23b-4a4c-a887-e9dce61ce9e3", imageHint: "group working together" },
    { name: "Self-Management Skills", icon: Milestone, description: "Organizing time and tasks to meet deadlines with resilience.", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2FAboutIBSelf-Manager.jpeg?alt=media&token=b9ae4c87-2344-439e-81b4-d76d08c48098", imageHint: "organized planner desk" }
];

const learnerProfiles = [
    { name: "Inquirers", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FInquirers.png?alt=media&token=99cff894-b451-4af9-8353-9debc7f37e16", imageHint: "curiosity magnifying glass", quote: "I am curious and enjoy learning." },
    { name: "Thinkers", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FThinkers.png?alt=media&token=425bb5d1-c116-400c-9dd9-932a43db6c70", imageHint: "brain lightbulb", quote: "I think carefully, analyze, solve problems & show initiative." },
    { name: "Knowledgeable", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FKnowledgeable.png?alt=media&token=71f0efe8-12e5-4dd8-b92d-eaa3147f9ae9", imageHint: "stack of books", quote: "I remember and understand what I have learned and use it to solve problems." },
    { name: "Communicators", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FCommunicators.png?alt=media&token=bde967f5-09b9-4173-9052-58891b715dc0", imageHint: "speech bubbles", quote: "I express myself confidently and listen to others' perspectives." },
    { name: "Principled", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FPrincipled.png?alt=media&token=14201d4f-6637-4de4-9431-332ff1112353", imageHint: "scales of justice", quote: "I tell the truth, act fairly, and do what is right." },
    { name: "Open-minded", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FOpen-Minded.png?alt=media&token=54a29465-ce86-4bbf-8bf3-8b0db5c5a360", imageHint: "globe connecting people", quote: "I hold my beliefs but respect other values and traditions." },
    { name: "Caring", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FCaring.png?alt=media&token=7258d824-3992-40cb-ae0a-1657d4386418", imageHint: "heart hands", quote: "I care about the people, plants and animals around me." },
    { name: "Balanced", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FBalanced.png?alt=media&token=51f15b9b-48b8-417f-9a6a-cd457233ac0f", imageHint: "yin yang symbol", quote: "I look after my mind and body to stay healthy and happy." },
    { name: "Reflective", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FReflective.png?alt=media&token=1e8fdf13-a001-4ec0-a75d-323f20a790ba", imageHint: "person looking in mirror", quote: "I think about my actions and know where I can improve." },
    { name: "Risk-takers", image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FLearner%20Profile%2FRisk-Takers.png?alt=media&token=00cbc5f9-e37f-48c4-baaf-fa9266337870", imageHint: "person climbing mountain", quote: "I have the confidence to try new things." },
];

const imageGallery = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FGrade%2012%20refractio.jpg?alt=media&token=7566fa84-ecf2-47ba-8310-de127971ab6a", hint: "students in a science lab" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FMYP%20Design%20%26%20tech%20showcase.jpg?alt=media&token=08291585-f3ff-4d4c-822b-13c226c25094", hint: "students presenting their work" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FGrade%2011%20-%20Madras%20Day.jpg?alt=media&token=8551ea5d-50a9-42b8-9de4-032fb216da01", hint: "students celebrating a cultural day" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FGrade%2011%20CAS%20-CS%20-%20Nathaniel.jpg?alt=media&token=971fee06-e84e-44be-9b02-821cc75c6f92", hint: "students with design projects" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FIMG_8485.jpg?alt=media&token=bf39b9f0-4b67-4559-a7e2-606ad3d9ee2c", hint: "student engaged in service" }
];

export default function IbPageContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FAbout%20IB%20Header%20Image.jpg?alt=media&token=de6a5c90-89a4-4614-93c8-c3d725520574", hint: "students collaborating globe" };
    const philosophyImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FAboutIBClassroomAlivewithInquiryoption.jpeg?alt=media&token=312b4bce-326b-441a-a5cb-42a55f469325", hint: "classroom discussion students" };
    
    const plugin = React.useRef(
      Autoplay({ delay: 3000, stopOnInteraction: true })
    )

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
                        alt="About IB"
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
                                About IB
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20 md:space-y-32">

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <p className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                What if your child’s classroom felt less like school—and more like the real world?
                            </p>
                            <div className="text-muted-foreground leading-relaxed space-y-4 text-lg">
                                <p>
                                    Recognized across the world for its rigor and relevance, the IB is more than a curriculum—it is a philosophy of education that transforms how children learn, think, and grow. Imagine a worldwide community of schools, educators and students with a shared mission to empower young people with the values, knowledge and skills to create a better and more peaceful world. <strong className="text-primary">This is the International Baccalaureate (IB).</strong>
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Philosophy Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-5 gap-12 items-center">
                             <div className="lg:col-span-2 relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={philosophyImage.src}
                                    alt="Students in a lively classroom discussion"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="object-cover"
                                    data-ai-hint={philosophyImage.hint}
                                />
                            </div>
                            <div className="lg:col-span-3">
                                <h2 className="text-3xl font-bold text-primary mb-4">A Classroom Alive with Inquiry</h2>
                                <div className="text-muted-foreground space-y-4">
                                    <p>
                                        An IB classroom is alive with inquiry: students debate global issues, design experiments, analyze data, build projects, and collaborate across cultures. Students are challenged to inquire, think independently, question and connect, engage with diverse perspectives, and apply their learning to real-world issues.
                                    </p>
                                    <p>
                                        Instead of being confined to traditional subjects, learning is interconnected, global, and meaningful—developing young people who are curious, compassionate, and courageous.
                                    </p>
                                </div>
                            </div>
                           
                        </section>
                    </AnimateOnScroll>
                    
                     {/* Gallery Carousel */}
                    <AnimateOnScroll>
                        <section>
                            <Carousel
                                plugins={[plugin.current]}
                                className="w-full"
                                onMouseEnter={plugin.current.stop}
                                onMouseLeave={plugin.current.play}
                                opts={{ loop: true }}
                            >
                                <CarouselContent>
                                    {imageGallery.map((img, index) => (
                                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                            <div className="p-1">
                                                <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                                                    <Image
                                                        src={img.src}
                                                        alt={img.hint}
                                                        fill
                                                        sizes="(max-width: 768px) 100vw, 50vw"
                                                        className="object-cover"
                                                        data-ai-hint={img.hint}
                                                    />
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <CarouselPrevious className="hidden sm:flex" />
                                <CarouselNext className="hidden sm:flex" />
                            </Carousel>
                        </section>
                    </AnimateOnScroll>


                    {/* Skills Pillars Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Skills That Last a Lifetime</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">Through this approach, learners develop skills that last a lifetime. They become critical thinkers who can weigh evidence before making decisions, communicators who can write with clarity and speak with confidence, researchers who can dig deep and synthesize knowledge, and collaborators who can respect perspectives different from their own. Just as importantly, they learn to manage themselves—to set goals, stay organized, reflect on progress, and persevere when challenged.</p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                            {skills.map((skill, index) => {
                                return (
                                    <AnimateOnScroll key={index} delay={index * 100}>
                                        <div className="group relative h-64 overflow-hidden rounded-2xl shadow-lg">
                                            <Image 
                                                src={skill.image}
                                                alt={skill.name}
                                                fill
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                data-ai-hint={skill.imageHint}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-all duration-300 group-hover:from-black/80"></div>
                                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                                <div className="flex items-center gap-3">
                                                    <skill.icon className="w-6 h-6" />
                                                    <h3 className="font-bold text-lg">{skill.name}</h3>
                                                </div>
                                                <div className="overflow-hidden transition-all duration-300 max-h-0 group-hover:max-h-40 group-hover:mt-2">
                                                    <p className="text-sm text-white/80">{skill.description}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </AnimateOnScroll>
                                );
                            })}
                        </div>
                    </section>
                    
                    {/* The IB Advantage Section */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-80 lg:h-96">
                                <Image
                                    src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FAbout%20IB%2FSkills%2FIB%20logo.png?alt=media&token=086e2631-aeae-4c59-8c1d-d57942e33f0d"
                                    alt="The IB Advantage"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-contain"
                                    data-ai-hint="IB logo"
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">The IB Advantage</h2>
                                <div className="text-muted-foreground leading-relaxed space-y-4 text-justify">
                                    <p>IB students succeed because they grow into agents of their own learning. The IB empowers young people to think critically, communicate confidently, and approach complexity with curiosity and courage. Rooted in the IB Learner Profile, students develop the values and dispositions—such as open-mindedness, principled action, and global awareness—that prepare them to navigate and influence an interconnected world.</p>
                                    <p>Through a broad, balanced, conceptual and connected curriculum, IB learners are challenged to engage deeply with ideas, inquire into real issues, and reflect on their growth. They learn how to learn—developing strong research, writing, analytical and self-management skills that become powerful tools for future success. IB students succeed because the IB does more than prepare them for exams—it prepares them for life. They leave school as resilient, internationally minded learners who are equipped to shape a better and more peaceful world.</p>
                                    <p>This is why universities worldwide consistently recognise IB students as exceptionally well-prepared. Research shows that IB graduates transition into higher education with confidence, thrive in academically demanding environments, and persevere through challenges.The IB programmes can give students a competitive edge, helping them to gain admission to universities and careers of their choice, support the smooth transition to university and ultimately perform better when they graduate from university.</p>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Learner Profile Section */}
                    <AnimateOnScroll>
                       <section className="bg-card py-16 rounded-2xl border shadow-lg">
                            <div className="container mx-auto px-4">
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The IB Learner Profile</h2>
                                    <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                                       At the heart of the IB are 10 attributes—qualities such as being inquirers, thinkers, communicators, and risk-takers—that guide students to see beyond themselves and embrace a global perspective. These attributes are not taught in isolation; they are lived, practiced, and reflected upon every single day, shaping young people into balanced, reflective, and caring individuals.
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                                    {learnerProfiles.map((profile, index) => (
                                        <AnimateOnScroll key={profile.name} delay={index * 50}>
                                            <div className="text-center group">
                                                 <div className="relative h-28 w-28 mx-auto mb-3">
                                                    <Image
                                                        src={profile.image}
                                                        alt={`${profile.name} icon`}
                                                        width={112}
                                                        height={112}
                                                        className="rounded-full object-cover border-4 border-transparent group-hover:border-primary/50 transition-all duration-300"
                                                        data-ai-hint={profile.imageHint}
                                                    />
                                                </div>
                                                <h3 className="font-semibold text-foreground text-base mb-1">{profile.name}</h3>
                                                <p className="text-xs text-muted-foreground leading-tight">{profile.quote}</p>
                                            </div>
                                        </AnimateOnScroll>
                                    ))}
                                </div>
                            </div>
                       </section>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
