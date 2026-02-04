"use client";

import { ContactForm } from "./contact-form";
import AnimateOnScroll from "@/components/ui/animate-on-scroll";
import { Mail, Phone, MapPin, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { motion } from 'framer-motion';
import { Suspense } from 'react';

const ContactFormWrapper = () => (
    <Suspense fallback={<div>Loading form...</div>}>
        <ContactForm />
    </Suspense>
);

export default function ContactPageContent() {
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2FContact%20Us.jpg?alt=media&token=fae92301-0c44-4f0f-8028-2726180cf34a", hint: "person writing letter" };
    const title = "Contact Us";
    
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
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                  
                  <AnimateOnScroll className="max-w-3xl mx-auto text-center mb-16">
                      <h2 className="text-3xl font-bold text-primary mb-6">Get in Touch</h2>
                      <p className="text-lg text-muted-foreground">We're here to answer any questions you have. Fill out the form below, and our team will get back to you as soon as possible.</p>
                  </AnimateOnScroll>

                  <AnimateOnScroll delay={150}>
                      <div className="max-w-3xl mx-auto bg-card p-8 rounded-2xl shadow-lg border">
                         <ContactFormWrapper />
                      </div>
                  </AnimateOnScroll>

                  <AnimateOnScroll delay={250}>
                      <div className="max-w-5xl mx-auto mt-20">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                              {/* General Contact */}
                              <div className="space-y-4">
                                  <h3 className="text-xl font-semibold text-primary">General Inquiries</h3>
                                  <div className="space-y-3 text-muted-foreground">
                                     <a href="mailto:mail@alphabet.school" className="flex items-center justify-center md:justify-start gap-3 hover:text-primary transition-colors">
                                         <Mail className="h-5 w-5 text-accent" />
                                         <span>mail@alphabet.school</span>
                                     </a>
                                     <a href="tel:+919383838777" className="flex items-center justify-center md:justify-start gap-3 hover:text-primary transition-colors">
                                         <Phone className="h-5 w-5 text-accent" />
                                         <span>+91 93838 38777</span>
                                     </a>
                                  </div>
                              </div>
                              {/* Palavakkam Campus */}
                              <div className="space-y-4">
                                  <h3 className="text-xl font-semibold text-primary">Palavakkam Campus</h3>
                                  <Link href="https://maps.google.com/maps?q=aLphabet%20International%20School%20Palavakkam" target="_blank" rel="noopener noreferrer" className="flex items-start justify-center md:justify-start gap-3 group">
                                     <MapPin className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                                     <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">No. 3, MGR Salai, Palavakkam, Chennai - 600041</p>
                                 </Link>
                              </div>
                              {/* St. Mary's Road Campus */}
                              <div className="space-y-4">
                                  <h3 className="text-xl font-semibold text-primary">St. Mary's Road Campus</h3>
                                   <Link href="https://maps.google.com/maps?q=178, St. Mary's Road, Alwarpet, Chennai - 600018" target="_blank" rel="noopener noreferrer" className="flex items-start justify-center md:justify-start gap-3 group">
                                     <MapPin className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                                     <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">178, St. Mary's Road, Alwarpet, Chennai - 600018</p>
                                 </Link>
                              </div>
                          </div>
                      </div>
                  </AnimateOnScroll>
                  
                  <AnimateOnScroll delay={350}>
                    <div className="max-w-3xl mx-auto mt-20">
                        <Card className="p-6 bg-primary/5 border-primary/10 relative overflow-hidden">
                            <Quote className="w-16 h-16 text-primary/10 absolute -top-4 -left-4" />
                            <blockquote className="relative z-10 text-center">
                                <p className="italic text-muted-foreground leading-relaxed">
                                    “People who really want to make a difference in the world usually do it in one way or another... they're satisfied with small changes. Over time though, the small changes add up.”
                                </p>
                                <cite className="block not-italic text-sm font-semibold text-primary mt-4">- Beth Clark</cite>
                            </blockquote>
                        </Card>
                    </div>
                  </AnimateOnScroll>
              </div>
            </div>
        </div>
    );
}
