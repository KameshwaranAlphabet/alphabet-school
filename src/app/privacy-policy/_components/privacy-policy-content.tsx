

"use client";

import Image from 'next/image';
import placeholderImages from '@/lib/placeholder-images.json';
import { slugify } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Eye, ShieldCheck, FileText, Database, UserCheck, Lock, FolderClock, Share2, Fingerprint, AlertTriangle, BookOpen, UserCog } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';

const policySections = [
    { title: "Purpose and Legal Basis", icon: FileText, content: "This Privacy Policy sets out the principles and practices governing the collection, processing, storage, disclosure, retention, and protection of personal data by aLphabet International School (hereinafter referred to as “the School”). The School processes personal data strictly in accordance with applicable Indian laws, including but not limited to the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023, associated rules, and, where applicable, international standards such as the General Data Protection Regulation (GDPR). The lawful bases for processing include consent, contractual necessity, compliance with legal obligations, protection of vital interests, performance of a public or educational function, and legitimate institutional interests." },
    { title: "Definitions", icon: BookOpen, content: "For the purposes of this Policy: “Personal Data” means any data about an identifiable individual. “Sensitive Personal Data” includes health data, special educational needs, biometric data, and safeguarding records. “Data Subject” refers to any individual whose personal data is processed. “Processing” includes collection, recording, storage, use, disclosure, transfer, and deletion." },
    { title: "Categories of Data Collected", icon: Database, content: "The School may collect, process, and retain the following categories: 3.1 Student Data (Identification details, academic records, assessment outcomes, Attendance, disciplinary, behavioural, and wellbeing records, Health, medical, counselling, and safeguarding information, Language acquisition and learning support documentation), 3.2 Parent/Guardian Data (Contact, identification, and relationship details, Financial, billing, and payment information, Communication records), 3.3 Staff and Contractor Data (Employment records, qualifications, background verification, Performance, appraisal, and training records), 3.4 Digital and Surveillance Data (Login credentials, system usage logs, CCTV footage, access control data, Transport GPS and safety monitoring data)." },
    { title: "Data Usage and Processing Objectives", icon: UserCheck, content: "Personal data is processed solely for legitimate institutional purposes, including but not limited to: Delivery and administration of educational programmes, Student safety, safeguarding, and welfare, Academic assessment, reporting, and certification, Regulatory compliance, accreditation, and audits, Operational management and institutional improvement." },
    { title: "Consent Management", icon: Fingerprint, content: "Where consent is required, it shall be obtained explicitly from parents/guardians or the data subject. Withdrawal of consent must be submitted in writing and may be subject to legal and operational constraints." },
    { title: "Data Security Measures", icon: Lock, content: "The School implements comprehensive safeguards including: Encrypted digital storage and secure servers, Role-based access controls, Google Workspace and Apple MDM security protocols, Regular audits, penetration testing, and staff training." },
    { title: "Data Retention and Deletion", icon: FolderClock, content: "Personal data is retained only for the duration necessary to fulfil its purpose or meet statutory requirements. Upon expiry, data is securely archived or permanently deleted in accordance with institutional retention schedules." },
    { title: "Data Sharing and Cross-Border Transfers", icon: Share2, content: "Data may be shared with authorized educational partners, service providers, regulatory bodies, or legal authorities strictly on a need-to-know basis and subject to confidentiality agreements. International transfers occur only where adequate safeguards are in place." },
    { title: "Rights of Data Subjects", icon: UserCog, content: "Data subjects may request access, rectification, erasure, restriction, or objection to processing, subject to legal limitations. Requests must be submitted to the designated Data Protection Officer." },
    { title: "Data Breach Protocol", icon: AlertTriangle, content: "In the event of a data breach, the School shall initiate immediate containment measures, conduct an internal investigation, notify affected parties where required, and report to relevant authorities in compliance with law." }
];

export default function PrivacyPolicyContent() {
    const { privacyPolicyHero } = placeholderImages;
    const title = "Privacy Policy";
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
                        src={privacyPolicyHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={privacyPolicyHero.hint}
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
