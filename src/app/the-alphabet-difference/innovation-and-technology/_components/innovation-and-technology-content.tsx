
"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { 
    ShieldCheck, Code, Lightbulb, Zap, ExternalLink, Laptop, Monitor, Cpu, Globe, Layers, BookOpen
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { cn } from '@/lib/utils';

const GoogleWorkspaceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <Image src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Innovation%20%26%20Technology%2FGoogle__G__logo.svg.webp?alt=media&token=5d9a61b7-d693-4e12-aa64-5b9d8b037734" alt="Google Workspace" width={40} height={40} />
);

const techContinuum = [
    {
        title: "PYP",
        level: "Building Digital Foundations",
        description: "Structured ICT classes begin in Grade 1 and research skills are introduced in Grade 2. By Grade 4, students advance to secondary research and begin using their own devices when necessary, ensuring they are confident, responsible, and capable digital learners. introduced to apps like Canva, Keynote, Powerpoint and more.",
        icon: Monitor,
        color: "border-blue-400"
    },
    {
        title: "MYP",
        level: "Independent Exploration",
        description: "Students build on the digital foundations to use technology more independently across subjects. Laptops become essential for research, presentations, and video projects. This hands-on approach ensures MYP students are confident, responsible, and adaptable digital learners.",
        icon: Laptop,
        color: "border-accent"
    },
    {
        title: "DP",
        level: "Professional Mastery",
        description: "Technology is central to learning at an advanced level. Students leverage tools such as academic databases, citation software, and virtual labs for thorough research. Through digital storytelling, they develop the ability to communicate complex ideas creatively.",
        icon: Cpu,
        color: "border-primary"
    }
];

const learningSpaces = [
    {
        title: "Google-enabled Workspace",
        icon: GoogleWorkspaceIcon,
        description: "Students and teachers use tools like Gmail, Google Docs, Slides, and Sheets to collaborate seamlessly, supporting real-time feedback and creative teamwork."
    },
    {
        title: "Tech-enabled Learning",
        icon: Zap,
        description: "Our Wi-Fi-enabled campus features interactive science labs with digital microscopes, real-time sensors, and 3D printers to foster hands-on discovery."
    },
    {
        title: "Apple-enabled School",
        icon: () => <Image src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" width={40} height={40} />,
        description: "iPads and MacBooks are integral to learning. Students create digital portfolios, animations, and dive into coding, all within a safe and secure MDM system."
    }
];

const initiatives = [
    {
        title: "Coding Club",
        icon: Code,
        description: "Students explore technology through interactive games, advancing to Swift and other programming languages. This hands-on environment fosters computational thinking, creativity, and real-world digital skills."
    },
    {
        title: "Spark Tank",
        icon: Lightbulb,
        description: "An annual 'Shark Tank Junior' event challenges students to tackle real-world problems, developing solutions from app prototypes to social initiatives. It's a laboratory for critical thinking, creativity, and action."
    }
]


export default function InnovationAndTechnologyPageContent() {
    const { innovationHero } = placeholderImages;
    const title = "Innovation & Technology";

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FInnovation%20and%20technology.jpg?alt=media&token=775e8d31-b424-44b8-9890-bd44e50e2f80"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"coding project"}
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
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                Technology is a powerful force transforming education today. Our ICT sessions and digital practices are designed to prepare students for a rapidly evolving world shaped by emerging technologies, while also enhancing their educational outcomes.
                            </p>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Technology Across the Continuum Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Technology Across the Continuum</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                Ensuring students are confident, responsible, and capable digital learners at every stage.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {techContinuum.map((item, index) => (
                                <AnimateOnScroll key={item.title} delay={index * 150}>
                                    <Card className={cn(
                                        "bg-card shadow-lg h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-8",
                                        item.color
                                    )}>
                                        <CardHeader className="text-center pb-2">
                                            <div className="inline-flex p-4 bg-primary/5 rounded-full mb-4 mx-auto">
                                                <item.icon className="h-8 w-8 text-primary" />
                                            </div>
                                            <CardTitle className="text-2xl font-bold text-primary">{item.title}</CardTitle>
                                            <p className="text-sm font-semibold text-accent uppercase tracking-wider">{item.level}</p>
                                        </CardHeader>
                                        <CardContent className="flex-grow">
                                            <p className="text-sm text-muted-foreground leading-relaxed text-center">{item.description}</p>
                                        </CardContent>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* AI in Education */}
                    <AnimateOnScroll>
                        <section className="grid lg:grid-cols-5 gap-12 items-center bg-card p-8 rounded-2xl shadow-lg border">
                             <div className="lg:col-span-2 flex justify-center">
                                <div className="w-64 h-64">
                                     <DotLottieReact
                                        src="https://lottie.host/b3d30744-9297-4b71-a7d9-ef5d027d35d6/NOwCxXP0pB.lottie"
                                        loop
                                        autoplay
                                        />
                                </div>
                             </div>
                            <div className="lg:col-span-3">
                                <h2 className="text-2xl font-bold text-primary mb-4">Harmonizing Technology with Human Values</h2>
                                <p className="text-muted-foreground">
                                    We believe the future of education lies in harmonizing technological advancements with core human values. By integrating Artificial Intelligence (AI) into our curriculum ethically, we aim to enhance the development of the IB learner profile attributes, ensuring our students are equipped to navigate and contribute positively to the AI-driven world.
                                </p>
                            </div>
                        </section>
                    </AnimateOnScroll>

                     {/* Learning Spaces Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Learning Spaces</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {learningSpaces.map((space, index) => (
                                <AnimateOnScroll key={space.title} delay={index * 150}>
                                    <Card className="p-6 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-b-4 border-transparent hover:border-primary">
                                        <div className="flex items-center gap-4 mb-3">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <space.icon/>
                                            </div>
                                            <h3 className="text-lg font-semibold text-foreground">{space.title}</h3>
                                        </div>
                                        <p className="text-muted-foreground text-sm">{space.description}</p>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                        <section className="bg-card p-8 md:p-12 rounded-2xl shadow-lg border">
                            <div className="grid lg:grid-cols-5 gap-8 items-center">
                                <div className="lg:col-span-2 flex justify-center">
                                    <div className="relative w-full h-64 rounded-xl overflow-hidden">
                                        <Image
                                            src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FThe%20aLphabet%20Difference%2FInnovation%20%26%20Technology%2FMeet%20IT%20Team%20(1).jpg?alt=media&token=ad7087b5-bb52-458d-93c3-0a0fafe44d7d"
                                            alt="aLphabet IT Team"
                                            fill
                                            className="object-cover"
                                            data-ai-hint="team portrait"
                                        />
                                    </div>
                                </div>
                                <div className="lg:col-span-3">
                                    <h2 className="text-2xl font-bold text-primary mb-4">Meet Our Technology Team</h2>
                                    <p className="text-muted-foreground mb-6">
                                        Our in-house IT Department operates at an enterprise level, managing everything from network infrastructure to custom software development. Discover the team that powers our digital campus.
                                    </p>
                                    <Button asChild className="glass-cta">
                                        <a href="https://it.myalphabet.school" target="_blank" rel="noopener noreferrer">
                                            Visit IT Department Website <ExternalLink className="ml-2 h-4 w-4" />
                                        </a>
                                    </Button>
                                </div>
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Student Data Privacy Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
                           <div className="text-center md:text-left">
                               <div className="flex justify-center md:justify-start items-center gap-4 mb-4">
                                <ShieldCheck className="h-8 w-8 text-accent" />
                                <h3 className="text-2xl font-bold text-primary">Student Data Privacy &amp; Security</h3>
                               </div>
                                <p className="mt-2 text-muted-foreground max-w-2xl">
                                    We prioritize the privacy and security of our students’ data. Our comprehensive data protection policy ensures that all personal and academic information is managed with the highest standards of care, complying with global regulations like GDPR and Indian Data Protection Laws.
                                </p>
                           </div>
                            <Button asChild variant="outline" className="mt-5 shrink-0">
                               <Link href="https://docs.myalphabet.school/flipbook/hAqGtNbjL92pnMxpueR6" target="_blank" rel="noopener noreferrer">View Policy</Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>

                     {/* Initiatives Section */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Student Initiatives</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {initiatives.map((item, index) => (
                                <AnimateOnScroll key={item.title} delay={index * 150}>
                                    <Card className="p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                                       <div className="flex flex-col md:flex-row items-center text-center md:text-left gap-6">
                                            <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                                                <item.icon className="h-10 w-10 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                                                <p className="text-muted-foreground text-sm">{item.description}</p>
                                            </div>
                                       </div>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
