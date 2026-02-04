
"use client";

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { slugify } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Scale, Eye, ShieldCheck, UserX, UserCheck, ShieldAlert, BookLock, RotateCw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';

const policySections = [
    { title: "Legal and Ethical Commitment", icon: ShieldCheck, content: "The School affirms its commitment to equality, inclusion, and dignity in compliance with constitutional principles, human rights standards, and IB philosophy." },
    { title: "Prohibited Grounds of Discrimination", icon: UserX, content: "Discrimination is prohibited on the basis of race, ethnicity, nationality, religion, gender, sexual orientation, disability, or socio-economic status." },
    { title: "Admissions and Access", icon: UserCheck, content: "Admissions decisions are made without discrimination, subject to age eligibility, academic readiness, and institutional capacity to provide appropriate support." },
    { title: "Inclusive Practices", icon: BookLock, content: "Reasonable accommodations and learning support are provided within available resources to ensure equitable access." },
    { title: "Harassment and Bullying", icon: ShieldAlert, content: "Any form of harassment, bullying, or discriminatory conduct is strictly prohibited and subject to disciplinary action." },
    { title: "Reporting and Enforcement", icon: Scale, content: "Concerns may be reported confidentially. The School shall investigate promptly and take appropriate action in accordance with due process." },
    { title: "Policy Review", icon: RotateCw, content: "This Policy shall be reviewed periodically to ensure ongoing compliance and effectiveness." }
];

export default function NonDiscriminationPolicyContent() {
    const { nonDiscriminationHero } = placeholderImages;
    const title = "Non-Discrimination Policy";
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
                        src={nonDiscriminationHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={nonDiscriminationHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                </motion.div>
                <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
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
