

"use client";

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { slugify } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Scale, ShieldCheck, BookOpen, CircleDollarSign, Users, MonitorSmartphone, Server, Globe, Eye } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';

const policySections = [
    { title: "Scope and Acceptance", icon: ShieldCheck, content: "These Terms govern the use of the School’s website, digital platforms, and services. Access constitutes acceptance without limitation or qualification." },
    { title: "Institutional Authority", icon: BookOpen, content: "The School reserves the right to determine academic programmes, policies, schedules, assessments, and operational decisions in alignment with IB standards and regulatory requirements." },
    { title: "Admissions and Enrollment", icon: Users, content: "Submission of an application does not guarantee admission. The School retains absolute discretion in admissions decisions, subject to applicable law." },
    { title: "Fees, Payments, and Refunds", icon: CircleDollarSign, content: "All fees are payable in accordance with published schedules. Fees once paid are non-refundable except where expressly stated in writing." },
    { title: "Code of Conduct", icon: Scale, content: "Students and parents are required to adhere to behavioural, academic integrity, and community standards as prescribed by the School." },
    { title: "Digital Usage and BYOD", icon: MonitorSmartphone, content: "Use of digital platforms and personal devices is subject to acceptable use policies. The School reserves the right to monitor usage for safety and compliance." },
    { title: "Limitation of Liability", icon: Server, content: "The School shall not be liable for indirect, incidental, or consequential damages arising from use of its services, except where prohibited by law." },
    { title: "Governing Law and Jurisdiction", icon: Globe, content: "These Terms are governed by the laws of India. Courts in Chennai shall have exclusive jurisdiction." }
];

export default function TermsContent() {
    const { termsHero } = placeholderImages;
    const title = "Terms & Conditions";
    const [activeSection, setActiveSection] = useState("");
    const observer = useRef<IntersectionObserver | null>(null);

    const [today, setToday] = useState('');

    useEffect(() => {
        setToday(new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }));

        observer.current = new IntersectionObserver((entries) => {
            const visibleSection = entries.find(entry => entry.isIntersecting)?.target;
            if (visibleSection) {
                setActiveSection(visibleSection.id);
            }
        }, { rootMargin: "-100px 0px -40% 0px" });

        const sections = document.querySelectorAll('section[data-section]');
        sections.forEach(section => observer.current?.observe(section));

        return () => {
            sections.forEach(section => observer.current?.unobserve(section));
        };
    }, []);

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 120; // Adjust for sticky header height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={termsHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={termsHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-24">
                    <div className="flex items-center gap-4">
                        <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                        <div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                {title}
                            </h1>
                            {today && <p className="mt-2 text-md text-white/90 drop-shadow">Last Updated: {today}</p>}
                        </div>
                    </div>
                </div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                        <aside className="lg:col-span-1 lg:sticky lg:top-28 h-fit">
                             <h2 className="font-semibold text-primary mb-4 text-lg flex items-center gap-2">
                                <Eye className="w-5 h-5"/>
                                On this page
                            </h2>
                             <ul className="space-y-2">
                                {policySections.map(section => (
                                    <li key={section.title}>
                                        <a 
                                            href={`#${slugify(section.title)}`}
                                            onClick={(e) => handleLinkClick(e, slugify(section.title))}
                                            className={cn(
                                                "group flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all duration-200",
                                                activeSection === slugify(section.title) ? "text-primary font-semibold" : ""
                                            )}
                                        >
                                            <div className={cn(
                                                "w-1 h-1 rounded-full bg-border transition-all duration-200",
                                                activeSection === slugify(section.title) ? "bg-primary scale-150" : "group-hover:bg-primary/50"
                                            )}/>
                                            {section.title}
                                        </a>
                                    </li>
                                ))}
                             </ul>
                        </aside>

                        <main className="lg:col-span-3 space-y-8">
                           {policySections.map((section, index) => {
                                const Icon = section.icon;
                                return (
                                <AnimateOnScroll key={section.title} delay={index * 100}>
                                    <section id={slugify(section.title)} data-section>
                                        <Card className="shadow-md hover:shadow-xl transition-shadow border-l-4 border-primary/50 hover:border-primary">
                                            <CardHeader className="flex flex-row items-center gap-4">
                                                <div className="bg-primary/10 p-3 rounded-full">
                                                    <Icon className="w-6 h-6 text-primary" />
                                                </div>
                                                <CardTitle className="text-xl text-primary">{section.title}</CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="prose prose-sm max-w-none text-foreground/80 leading-relaxed">
                                                    <p>{section.content}</p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </section>
                                </AnimateOnScroll>
                            )})}
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
}
