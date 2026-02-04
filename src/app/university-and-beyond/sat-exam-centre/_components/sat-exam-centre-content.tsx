"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { 
    Award, ShieldCheck, Building, GraduationCap, ArrowRight, ExternalLink, AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import React from 'react';

const keyFeatures = [
    {
        icon: ShieldCheck,
        title: "Supportive Environment",
        description: "A comfortable and familiar setting to reduce exam-day stress and help you perform your best."
    },
    {
        icon: Award,
        title: "Official Resources",
        description: "Access to the latest information and guidance directly from the College Board."
    },
    {
        icon: Building,
        title: "Modern Facilities",
        description: "State-of-the-art infrastructure to ensure a smooth and seamless testing experience."
    },
    {
        icon: GraduationCap,
        title: "Pathway to Success",
        description: "A crucial step on your journey to top universities in India and around the world."
    }
];

const faqData = [
    {
        question: "What is the SAT and is aLphabet an official test centre?",
        answer: "The SAT is a standardized university entrance examination administered by the College Board and recognized by institutions worldwide. aLphabet is an officially authorized SAT Test Centre. The school functions exclusively as a licensed examination venue and is not involved in the development, administration, evaluation, scoring, or result processing of the SAT. Candidates from any school may register and sit for the SAT at aLphabet."
    },
    {
        question: "Does aLphabet provide SAT preparation or coaching services?",
        answer: "No. aLphabet does not offer SAT coaching, training, or preparatory programs. The centre provides examination infrastructure and invigilation services in accordance with College Board regulations only."
    },
    {
        question: "How do I register for the SAT at aLphabet? Can the school register on my behalf?",
        answer: "All registrations must be completed directly through the official College Board website. aLphabet does not register candidates, process payments, manage refunds, or facilitate date or centre changes on behalf of candidates."
    },
    {
        question: "Is on-site or walk-in registration available?",
        answer: "No. On-site, offline, or walk-in registrations are not permitted under any circumstances."
    },
    {
        question: "Who should be contacted for SAT-related enquiries?",
        answer: "All enquiries relating to registration, account access, admission tickets, technical issues, rescheduling, refunds, or score reporting must be directed to College Board Student Support. aLphabet does not provide administrative or technical assistance for SAT services."
    },
    {
        question: "What time should candidates arrive on test day?",
        answer: "Candidates are required to report at least 30–45 minutes prior to the time stated on their admission ticket. Late arrival may result in denial of entry, in accordance with College Board policies."
    },
    {
        question: "What must candidates bring on test day?",
        answer: <>
            <p className="mb-2">Candidates are required to present:</p>
            <ul className="list-disc list-inside space-y-1 pl-4 mb-2">
                <li>A printed admission ticket</li>
                <li>A valid original photo identification document (Passport / Aadhaar / School ID)</li>
                <li>Two No. 2 pencils with erasers</li>
                <li>An approved calculator (as per College Board specifications)</li>
            </ul>
            <p>Water bottles and light refreshments are permitted only during scheduled breaks. Food and beverages are not permitted within testing rooms. Candidates may access refreshments only in designated areas and strictly within break durations. Once a break concludes, the Bluebook examination timer resumes automatically.</p>
        </>
    },
    {
        question: "Which items are prohibited in the examination hall?",
        answer: "The following items are strictly prohibited: mobile phones, smart watches, earphones, cameras, books, notes, and any unauthorized electronic devices. Personal belongings must be stored in designated areas at the candidate’s own risk. The centre does not assume responsibility for lost or damaged items."
    },
    {
        question: "Is the SAT administered digitally? Are personal devices required?",
        answer: "Yes. The SAT is administered in digital format. Candidates must bring a fully charged personal laptop or tablet with the Bluebook application installed and tested in advance. aLphabet does not provide testing devices."
    },
    {
        question: "Are internet connectivity and power backup available?",
        answer: "Yes. Secure examination Wi-Fi (SSID: aLphabet) and power backup facilities are available. However, the centre is not responsible for technical malfunctions related to personal devices or software."
    },
    {
        question: "What facilities are available at the centre?",
        answer: "The centre provides air-conditioned examination rooms, drinking water, and washroom facilities. Catering services are not provided."
    },
    {
        question: "Are parents or visitors permitted on campus?",
        answer: "No. Parents and visitors are not permitted within examination areas during testing sessions. Campus access is restricted to registered candidates presenting valid admission documentation."
    },
    {
        question: "Is there a prescribed dress code?",
        answer: "Candidates are expected to wear appropriate and comfortable attire. Caps and hooded garments are not permitted within examination halls, except for religious reasons. Outer garments may be subject to inspection."
    },
    {
        question: "What are the consequences of violating examination rules?",
        answer: "Any breach of examination regulations, including misconduct or unauthorized communication, may result in immediate dismissal and reporting to the College Board, potentially leading to score cancellation."
    },
    {
        question: "Are accommodations available for candidates with special requirements?",
        answer: "Yes, provided such accommodations have been formally approved by the College Board in advance. aLphabet does not have the authority to approve or modify accommodation requests."
    },
    {
        question: "When and how are examination results released?",
        answer: "Results are published directly by the College Board, typically within two to three weeks following the examination. aLphabet does not have access to candidate scores."
    },
    {
        question: "Can aLphabet submit scores to universities on behalf of candidates?",
        answer: "No. Candidates are responsible for submitting official score reports through the College Board portal."
    },
    {
        question: "What procedures apply in case of illness or emergency?",
        answer: "Basic medical assistance will be provided where necessary. However, interrupted examinations cannot be resumed or repeated at the centre."
    },
    {
        question: "Is the centre liable for personal or technical issues?",
        answer: "No. aLphabet does not accept responsibility for lost personal items, device failures, missed examinations, or technical disruptions associated with College Board systems."
    }
];

export default function SatExamCentreContent() {
    const { satExamCentreInfo } = placeholderImages;
    const title = "SAT Exam Centre";
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FUniversity%20and%20Beyond%2FSAT%20Exam%20Centre.jpg?alt=media&token=45bff534-685e-4f1c-bdff-fe25bc38a550", hint: "student exam hall" };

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
                        alt={title}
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
                        <section className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                                <Image
                                    src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FUniversity%20and%20Beyond%2FSAT%20Exam%2Fsat.webp?alt=media&token=798ff3c4-75a5-4bf9-82f7-0c5f57d48b5d"}
                                    alt="Student focused during an exam"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover"
                                    data-ai-hint={satExamCentreInfo.hint}
                                />
                            </div>
                            <div>
                                <h2 className="text-3xl font-headline font-bold text-primary mb-6">aLphabet is a official SAT test centre</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    aLphabet is a official SAT test centre, providing students with a convenient and supportive environment to take this important college entrance exam. As a centre, we ensure that students have all the resources, guidance, and facilities needed to perform at their best, helping them take the next step toward higher education opportunities both in India and abroad.
                                </p>
                                <Button asChild className="mt-6 glass-cta">
                                    <a href="https://satsuite.collegeboard.org/sat/test-center-search" target="_blank" rel="noopener noreferrer">
                                        Visit College Board <ExternalLink className="ml-2 h-4 w-4" />
                                    </a>
                                </Button>
                            </div>
                        </section>
                    </AnimateOnScroll>

                    {/* Key Features Section */}
                    <section>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {keyFeatures.map((feature, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <Card className="bg-card text-center p-6 shadow-md h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                                        <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                                            <feature.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    <AnimateOnScroll>
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Frequently Asked Questions</h2>
                                <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                    Important information for test day.
                                </p>
                            </div>
                            <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
                                {faqData.map((faq, index) => (
                                    <AccordionItem key={index} value={`item-${index}`}>
                                        <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">{faq.question}</AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground leading-relaxed">
                                            {faq.answer}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </section>
                    </AnimateOnScroll>
                    
                    <AnimateOnScroll>
                        <section>
                           <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                                <Card className="bg-destructive/10 border-destructive/50 h-full">
                                    <CardHeader className="flex-row items-center gap-4">
                                        <AlertTriangle className="h-8 w-8 text-destructive" />
                                        <CardTitle className="text-destructive">Institutional Disclaimer</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-destructive/90">aLphabet internationaL schooL operates solely as an authorized SAT Test Centre. The institution bears no responsibility for candidate registration, payments, admission documentation, examination outcomes, rescheduling, refunds, or amendments to College Board policies. All services are governed exclusively by College Board terms and conditions.</p>
                                    </CardContent>
                                </Card>
                                 <Card className="border-primary/20 h-full">
                                    <CardHeader className="flex-row items-center gap-4">
                                        <ShieldCheck className="h-8 w-8 text-primary" />
                                        <CardTitle className="text-primary">Official Notice to Candidates</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">For all SAT-related matters including registration, admission tickets, scores, refunds, rescheduling, or technical concerns, candidates must contact College Board Student Support directly. aLphabet does not provide support for these services.</p>
                                    </CardContent>
                                </Card>
                           </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* CTA Section */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
                           <div>
                                <h3 className="text-2xl font-bold text-primary">Preparing for University?</h3>
                                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                                    Our commitment to your success extends beyond the SAT. Explore how our dedicated team provides comprehensive university guidance.
                                </p>
                           </div>
                            <Button asChild size="lg" className="glass-cta shrink-0 text-lg px-8 py-6 rounded-full">
                               <Link href="/university-and-beyond/university-guidance">University Guidance <ArrowRight className="ml-2 h-5 w-5" /></Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
        </div>
    );
}
