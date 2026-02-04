

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Award, BookCheck, BrainCircuit, Users, Scale, Settings, Heart, Briefcase, Lightbulb, Handshake, Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import React from 'react';
import { motion } from 'framer-motion';

const idealFor = [
    {
        icon: Star,
        text: "Have a passion or interest in a specific career pathway."
    },
    {
        icon: Handshake,
        text: "Prefer learning that is applied, hands-on, and connected to real life."
    },
    {
        icon: Award,
        text: "Want an internationally recognized qualification that opens multiple pathways."
    },
    {
        icon: BrainCircuit,
        text: "Value the IB’s emphasis on inquiry, ethics, international-mindedness, and personal growth."
    }
];

const cpComponents = [
    {
        icon: BookCheck,
        title: "DP Courses",
        description: "A minimum of two IB Diploma Programme (DP) courses that build strong disciplinary knowledge, critical thinking, and research skills.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/CP%2FDPCourse.jpeg?alt=media&token=2dd2405e-1bb0-4022-83fb-f839588a08ee",
        imageHint: "students in classroom"
    },
    {
        icon: Briefcase,
        title: "Career-related Study",
        description: "A practical, applied programme aligned with students’ career interests—such as business, technology, design, health sciences, entrepreneurship, or communications.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/CP%2FCareer%20related%20study.jpeg?alt=media&token=fe0c7272-d374-4a35-bf97-90b119451973",
        imageHint: "student in internship"
    },
    {
        icon: Lightbulb,
        title: "The CP Core",
        description: "A distinctive element that develops personal and professional readiness through Personal and Professional Skills, Service Learning, Language Development, and a Reflective Project.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/CP%2FDPCore.jpeg?alt=media&token=51668a63-fc3a-4988-acc0-d6bb4a31a410",
        imageHint: "students collaborating project"
    }
];

export default function CareerProgrammeContent() {
  const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/CP%2FBanner.jpeg?alt=media&token=7984a1ac-7c1c-4e0e-a421-dff32167065b", hint: "student working on project" };
  const title = "Career-related Programme (CP)";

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
        </motion.div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
              {title}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative z-10">
        <div className="container mx-auto px-4 space-y-20 md:space-y-28">
          
          <AnimateOnScroll>
            <section className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                  A Future-Focused Pathway
              </h2>
              <div className="text-muted-foreground leading-relaxed space-y-4">
                  <p>
                      aLphabet internationaL schooL is a candidate school* for the Career-related Programme. We are on track to be authorized as an IB World School offering the CP. Stay tuned for more updates on our journey!
                  </p>
              </div>
            </section>
          </AnimateOnScroll>
          
          <AnimateOnScroll>
             <section>
                <div className="text-center mb-12">
                     <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">The CP is ideal for students who:</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {idealFor.map((item, index) => (
                        <AnimateOnScroll key={index} delay={index * 100}>
                            <motion.div
                                whileHover={{ y: -5, scale: 1.02, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
                                className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-sm h-full border border-transparent hover:border-primary/50 transition-colors"
                            >
                                <div className="bg-accent/10 p-3 rounded-full mt-1">
                                    <item.icon className="h-6 w-6 text-accent"/>
                                </div>
                                <p className="text-muted-foreground">{item.text}</p>
                            </motion.div>
                        </AnimateOnScroll>
                    ))}
                </div>
             </section>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <section className="text-center">
               <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-12">The CP Framework: A Powerful Combination</h2>
               <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {cpComponents.map((item, index) => (
                      <AnimateOnScroll key={item.title} delay={index * 150}>
                        <div className="relative rounded-2xl shadow-lg overflow-hidden h-96 group">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={item.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm">
                                        <item.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-2xl font-bold drop-shadow-md">{item.title}</h3>
                                </div>
                                <p className="text-sm text-white/90 drop-shadow-sm max-w-md">{item.description}</p>
                            </div>
                        </div>
                      </AnimateOnScroll>
                  ))}
               </div>
            </section>
          </AnimateOnScroll>
          
           <AnimateOnScroll>
                <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                    <h3 className="text-2xl font-bold text-primary">Authorization in Progress</h3>
                    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                        aLphabet internationaL schooL is a candidate school* for the Career-related Programme. We are on track to be authorized as an IB World School offering the CP. Stay tuned for more updates on our journey!
                    </p>
                </div>
            </AnimateOnScroll>

        </div>
      </main>
    </div>
  );
}
