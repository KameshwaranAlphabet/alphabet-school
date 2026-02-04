"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import AnimateOnScroll from "@/components/ui/animate-on-scroll";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from 'framer-motion';
import { slugify } from "@/lib/utils";
import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

const faqData = {
    "Admissions": [
        { q: "What is the age requirement for admission?", a: "Children must meet the requisite age for their desired grade level as of May 31st of the academic year. You can find a detailed breakdown on our Grade Comparison page." },
        { q: "What documents are required for application?", a: "You will need the student's birth certificate, previous school records/transcripts, immunization records, and passport-sized photographs. Specific requirements may vary by grade level." },
        { q: "Is there an application fee?", a: "Yes, there is a non-refundable application fee of INR 2500." },
        { q: "Do you accept mid-year admissions?", a: "Mid-year admissions are considered on a case-by-case basis, depending on seat availability. Please contact our admissions office directly to inquire." },
    ],
    "Academics & Curriculum": [
        { q: "What is the International Baccalaureate (IB)?", a: "The IB is a globally recognized curriculum framework that focuses on inquiry-based, student-centered learning. It encourages students to think critically, ask questions, and make connections between their studies and the real world." },
        { q: "What is an 'IB Continuum School'?", a: "An IB Continuum School, like aLphabet, is authorized to offer at least three of the core IB programmes (PYP, MYP, DP), providing a continuous and cohesive educational experience from early years through to graduation." },
        { q: "What is the language of instruction?", a: "The primary language of instruction is English. We also offer language acquisition courses in Hindi, Tamil, and French." },
        { q: "How is technology integrated into learning?", a: "Technology is used as a tool to enhance learning across all subjects. From interactive whiteboards in early years to a 1:1 device program in upper grades, we equip students with the skills to be responsible digital citizens." },
    ],
    "Student Life": [
        { q: "What extracurricular activities are available?", a: "We offer a wide range of activities including competitive sports, visual and performing arts, Model United Nations (MUN), robotics, debate, and various student-led clubs." },
        { q: "Is there a school bus service?", a: "Yes, we have a fleet of air-conditioned buses equipped with GPS tracking and security cameras. Our trained staff ensure a safe and comfortable journey for students." },
        { q: "What kind of learning support do you offer?", a: "We have a dedicated Learning Support team that provides assistance for students with diverse learning needs, including ESL (English as a Second Language) support and academic counseling." },
    ]
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": Object.values(faqData).flat().map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
        }
    }))
};

export default function FaqContent() {
    const title = "FAQs";
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FEnrollment%2FFAQs%20Banner%20Header.jpg?alt=media&token=9a79603b-4699-44da-8588-d26f307b7a79", hint: "question mark abstract" };
    const [activeSection, setActiveSection] = useState("");
    const observer = useRef<IntersectionObserver | null>(null);

    useEffect(() => {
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

    return (
        <div className="bg-background text-foreground -mt-[96px]">
           <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            </head>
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
                <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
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
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
              <AnimateOnScroll className="max-w-4xl mx-auto text-center mb-16">
                <p className="text-lg text-muted-foreground">
                    We've compiled answers to some of the most common questions we receive from prospective families. If you can't find what you're looking for, please don't hesitate to reach out.
                </p>
              </AnimateOnScroll>
              
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                  
                  {/* Accordions */}
                  <main className="lg:col-span-3">
                    {Object.entries(faqData).map(([category, faqs], index) => (
                        <AnimateOnScroll key={category} delay={index * 150}>
                            <section className="mb-12" id={slugify(category)} data-section>
                                <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary mb-6 pb-2 border-b-2 border-primary/20">{category}</h2>
                                <Accordion type="single" collapsible className="w-full">
                                    {faqs.map((faq, faqIndex) => (
                                        <AccordionItem key={faqIndex} value={`item-${faqIndex}`}>
                                            <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">{faq.q}</AccordionTrigger>
                                            <AccordionContent className="text-muted-foreground leading-relaxed">
                                                {faq.a}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </section>
                        </AnimateOnScroll>
                    ))}
                  </main>

                  {/* Sticky Navigation */}
                  <aside className="hidden lg:block lg:col-span-1">
                      <div className="lg:sticky lg:top-28 h-fit bg-card p-6 rounded-xl border">
                         <h2 className="font-semibold text-primary mb-4 text-lg">On this page</h2>
                         <ul className="space-y-2">
                            {Object.keys(faqData).map(category => (
                                <li key={category}>
                                    <a 
                                        href={`#${slugify(category)}`}
                                        className={cn(
                                            "block text-sm text-muted-foreground hover:text-primary transition-all duration-200 border-l-2 border-transparent pl-4",
                                            activeSection === slugify(category) ? "text-primary font-semibold border-primary" : "hover:border-primary/50"
                                        )}
                                    >
                                        {category}
                                    </a>
                                </li>
                            ))}
                         </ul>
                      </div>
                  </aside>
              </div>

              <AnimateOnScroll delay={Object.keys(faqData).length * 150}>
                 <div className="mt-16 bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                    <h3 className="text-2xl font-bold text-primary">Still Have Questions?</h3>
                    <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                        Our admissions team is ready to provide the answers you need.
                    </p>
                    <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                       <Link href="/contact-us">Contact Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
                    </Button>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
    );
};
