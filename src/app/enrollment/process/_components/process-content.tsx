"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Mail, ArrowRight, UserCheck, FileText, FileCheck, Users, School, GraduationCap, CalendarDays, History, Building } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';

const steps = [
    { 
        icon: FileText, 
        title: "Online Application", 
        description: (
            <>
              Submit the online application form with all required documents. The application fee is a non-refundable INR 2500. Please ensure all fields are complete to avoid rejection.
              <button onClick={() => window.open('https://alphabet.myschoolone.com/cloud/Admission/ApplicationFormV3.php', '_blank')} className="flex items-center justify-center mx-auto mt-6 bg-accent text-accent-foreground font-bold py-3 px-8 rounded-lg shadow-md hover:bg-accent/90 transition-all duration-300 transform hover:scale-105">
                    Apply Online Now
                    <ArrowRight className="ml-2" size={20} />
                </button>
            </>
        ),
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FAdmission%20Process%2FOnline%20Application-min%20(2).jpg?alt=media&token=c2b2d1f2-81de-488c-8a65-9bca1a93c473",
        imageHint: placeholderImages.admissionStep1.hint
    },
    { 
        icon: UserCheck, 
        title: "Application Review", 
        description: "Our administrative team will carefully review your submitted application. You will be contacted by a member of our team upon successful review.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FAdmission%20Process%2FApplication%20Review-min%20(2).jpg?alt=media&token=28065ebc-6d4e-41a3-a469-2ac441b21ec8",
        imageHint: placeholderImages.admissionStep2.hint
    },
    { 
        icon: Users, 
        title: "Interaction & Visit", 
        description: (
            <>
                <strong className="block text-foreground text-base">Mom & Me to Explorers (LKG):</strong>
                <p className="text-muted-foreground">Required student & parent campus visit.</p>
                <strong className="block text-foreground mt-4 text-base">Learners (UKG) to Grade XI:</strong>
                <p className="text-muted-foreground">Scheduled interview for the student and parents.</p>
            </>
        ),
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FAdmission%20Process%2FInteraction%20%26%20Visit-min%20(2).jpg?alt=media&token=6994e490-328e-4220-b3c3-34b3577f3dfc",
        imageHint: placeholderImages.admissionStep3.hint
    },
    { 
        icon: FileCheck, 
        title: "Diagnostics test", 
        description: "Students seeking admission into Learners (UKG) to Grade XI will complete a diagnostics test to assess their academic readiness.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FAdmission%20Process%2FAdmission%20Test-min%20(2).jpg?alt=media&token=ecaff9d4-833c-451c-8660-c5d3abc9d6f1",
        imageHint: placeholderImages.admissionStep4.hint
    },
    { 
        icon: School, 
        title: "Final Admission", 
        description: "A provisional letter of admission will be sent. Upon receipt, you are required to pay the fees and submit the original transfer certificate to finalize the admission.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FAdmission%20Process%2FFinal%20Admission-min%20(2).png?alt=media&token=036065e3-65bb-4e50-a6ca-d7c9251d14b5",
        imageHint: placeholderImages.admissionStep5.hint
    },
];

const admissionCriteria = [
    {
        icon: History,
        text: "Meet the school's policy regarding eligibility for admission."
    },
    {
        icon: GraduationCap,
        text: "Enrolment is based on age, school records, academic achievements, and grade level completion."
    },
    {
        icon: CalendarDays,
        text: "Child must meet the requisite age requirement as on May 31st of the academic year."
    },
    {
        icon: Building,
        text: "Admission for 'Mom & Me' to Explorers (LKG) is based on the student and parent visit."
    }
];

const Stepper = ({ currentStep, setCurrentStep }: { currentStep: number; setCurrentStep: (step: number) => void; }) => {
    const progressPercentage = (currentStep / (steps.length - 1)) * 100;

    return (
        <div className="w-full px-4 sm:px-0">
            <div className="relative mb-12 flex justify-between items-center w-full max-w-2xl mx-auto">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-border -translate-y-1/2" />
                <div 
                    className="absolute top-1/2 left-0 h-1 bg-accent -translate-y-1/2 transition-all duration-500 ease-in-out"
                    style={{ width: `${progressPercentage}%` }}
                />

                {steps.map((step, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentStep(index)}
                        className="relative flex flex-col items-center gap-2 text-center group z-10"
                    >
                        <div className={cn(
                            "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 bg-background",
                            currentStep >= index ? "border-accent" : "border-border",
                            currentStep === index ? "bg-accent text-accent-foreground" : "text-muted-foreground group-hover:border-accent group-hover:text-accent"
                        )}>
                            <step.icon className="h-6 w-6" />
                        </div>
                    </button>
                ))}
            </div>
             <div className="flex justify-between items-start w-full max-w-2xl mx-auto -mt-10">
                 {steps.map((step, index) => (
                    <div key={index} className="w-1/5 text-center px-1">
                        <p className={cn(
                            "text-xs sm:text-sm font-medium transition-colors",
                            currentStep === index ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                        )}>{step.title}</p>
                    </div>
                 ))}
            </div>
        </div>
    );
};

export default function ProcessContent({ heroImage }: { heroImage: { src: string, hint: string } }) {
    const [currentStep, setCurrentStep] = useState(0);
    const ActiveIcon = steps[currentStep].icon;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep(prevStep => (prevStep + 1) % steps.length);
        }, 5000); 

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-background font-sans antialiased -mt-[96px]">
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FEnrollment%2FAdmission%20Process%20Header.jpg?alt=media&token=51a6bbe0-fb7d-480b-a0c0-62b0115be838"}
                        alt="Admission Process"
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
                                Admission Process
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>
            <div className="relative z-10 bg-background">
                <div className="container mx-auto p-4 sm:p-6 lg:p-12">
                    <main className="my-12">
                        <AnimateOnScroll className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">A step-by-step guide</h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-16">
                                Joining aLphabet International School is the first step in your child’s IB journey. Our admissions team is here to guide you through every stage of the process.
                            </p>
                        </AnimateOnScroll>
                        
                        <AnimateOnScroll>
                            <Stepper currentStep={currentStep} setCurrentStep={setCurrentStep} />
                        </AnimateOnScroll>
                        
                        <div className="mt-12 h-auto">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentStep}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="max-w-4xl mx-auto bg-card p-8 rounded-2xl shadow-lg border grid md:grid-cols-2 gap-8 items-center"
                                >
                                    <div className="relative h-64 md:h-80 w-full rounded-lg overflow-hidden">
                                        <Image 
                                            src={steps[currentStep].image}
                                            alt={steps[currentStep].title}
                                            fill
                                            className="object-contain"
                                            data-ai-hint={steps[currentStep].imageHint}
                                        />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <div className="inline-flex items-center gap-4 mb-4">
                                            <div className="bg-primary/10 p-3 rounded-full">
                                                <ActiveIcon className="h-8 w-8 text-primary" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-primary">{steps[currentStep].title}</h3>
                                        </div>
                                        <div className="text-muted-foreground leading-relaxed text-sm">
                                            {steps[currentStep].description}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </main>

                     {/* Admission Criteria Section */}
                    <AnimateOnScroll>
                        <section className="py-16">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-primary">Admission Criteria</h2>
                                <p className="text-lg text-muted-foreground mt-2">Ensuring a good fit for every learner.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                                {admissionCriteria.map((item, index) => {
                                    const Icon = item.icon;
                                    return (
                                        <Card key={index} className="p-6 flex items-center gap-4 bg-card shadow-sm hover:shadow-md transition-shadow">
                                            <div className="p-3 bg-accent/10 rounded-full">
                                                <Icon className="h-8 w-8 text-accent"/>
                                            </div>
                                            <p className="text-muted-foreground">{item.text}</p>
                                        </Card>
                                    );
                                })}
                            </div>
                        </section>
                    </AnimateOnScroll>
                    
                    {/* Ready to Apply Section */}
                    <AnimateOnScroll>
                        <section className="max-w-3xl mx-auto mt-8">
                            <Card className="p-8 md:p-12 text-center bg-card shadow-lg border">
                                <h2 className="text-3xl font-bold text-primary mb-4">Ready to Apply?</h2>
                                <p className="text-muted-foreground mb-4">Our admissions team is happy to help with any questions you may have, to help make the experience as smooth and efficient as possible.</p>
                                <p className="text-muted-foreground mb-6">
                                    For any queries, write to us at: <a href="mailto:admissions@alphabet.school" className="text-primary font-semibold hover:underline">admissions@alphabet.school</a>
                                </p>
                                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                                    <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer">
                                        Apply Online Now <ArrowRight className="ml-2 h-5 w-5"/>
                                    </Link>
                                </Button>
                            </Card>
                        </section>
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
