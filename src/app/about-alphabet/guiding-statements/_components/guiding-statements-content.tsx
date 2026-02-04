"use client";

import Image from 'next/image';
import { Target, Lightbulb, Heart, Globe, LifeBuoy, Quote as QuoteIcon } from 'lucide-react';
import { IoBookSharp } from "react-icons/io5";
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';

const coreValues = [
    {
        icon: Heart,
        title: "Empathy",
        description: "We cultivate a community where students learn to understand and share the feelings of others, fostering compassion and kindness."
    },
    {
        icon: LifeBuoy,
        title: "Resilience",
        description: "We empower students to face challenges with courage, learn from setbacks, and adapt to a changing world with confidence."
    },
    {
        icon: Globe,
        title: "Global Mindedness",
        description: "We encourage learners to appreciate diverse cultures, understand global issues, and act as responsible citizens of the world."
    }
];

export default function GuidingStatementsContent() {
  const { guidingStatementsHero } = placeholderImages;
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
              src={guidingStatementsHero.src}
              alt="Guiding Statements"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={guidingStatementsHero.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
               <div className="flex items-center gap-4">
                 <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                 <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                    Guiding Statements
                 </h1>
               </div>
            </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="relative z-10 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
          
          <AnimateOnScroll>
            <section className="max-w-4xl mx-auto text-center">
                <p className="text-lg text-muted-foreground leading-relaxed">
                    Rooted in the values of the IB, our vision and mission reflect our commitment to empowering students to discover their purpose, embrace diversity, lead with integrity and play a pivotal role in helping to create a better world. This is done as a community - with the leadership team, faculty, students and the parents working hand in hand in an open environment, promoting international-mindedness.
                </p>
            </section>
          </AnimateOnScroll>

          {/* Vision and Mission Section */}
          <section className="grid lg:grid-cols-2 gap-8 items-stretch">
             <AnimateOnScroll>
                <div className="bg-card h-full rounded-2xl shadow-lg border p-8 md:p-12 text-center flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <Lightbulb className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">Our Vision</h2>
                    <p className="text-muted-foreground leading-relaxed flex-grow">
                        aLphabet’s vision is to provide a stimulating learning environment for children and develop a sense of “yearning for learning” amongst young minds by nurturing the uniqueness of each child. We achieve this in myriad ways right from our classroom environment to our pedagogy which is upgraded regularly. We aim at imparting a holistic education, fostering every child in becoming a confident, independent and a self-esteemed individual.
                    </p>
                </div>
             </AnimateOnScroll>
             <AnimateOnScroll delay={150}>
                <div className="bg-card h-full rounded-2xl shadow-lg border p-8 md:p-12 text-center flex flex-col items-center">
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <Target className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="text-3xl font-headline font-bold text-primary mb-4">Our Mission</h2>
                    <div className="text-muted-foreground space-y-4 text-left leading-relaxed">
                        <p>aLphabet endeavours to create a stimulating environment to foster passion amongst lifelong inquirers and broaden their awareness of the global community.</p>
                        <p>The student-centric approach to learning, along with rigorous assessments, strives to gauge the holistic development of curious minds.</p>
                        <p>Learners are empowered to act responsibly, embrace diverse cultures and contribute meaningfully to a united, sustainable world.</p>
                    </div>
                </div>
             </AnimateOnScroll>
          </section>

          {/* Core Values Section */}
          <section>
              <AnimateOnScroll className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Core Values</h2>
              </AnimateOnScroll>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {coreValues.map((value, index) => (
                      <AnimateOnScroll key={value.title} delay={index * 150}>
                          <div className="text-center p-8 bg-card shadow-lg h-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-t-4 border-accent">
                              <div className="inline-flex p-4 bg-accent/10 rounded-full mb-4">
                                  <value.icon className="h-10 w-10 text-accent" />
                              </div>
                              <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                              <p className="text-sm text-muted-foreground flex-grow">{value.description}</p>
                          </div>
                      </AnimateOnScroll>
                  ))}
              </div>
          </section>

          <AnimateOnScroll>
            <section className="bg-primary/5 rounded-xl shadow-lg p-8 md:p-12 border-l-4 border-primary">
                <QuoteIcon className="w-12 h-12 text-primary/30 mb-4" />
                <blockquote className="text-lg font-serif text-muted-foreground leading-relaxed italic">
                    “I started aLphabet out of a deep belief that young minds are capable of far more than what the traditional school system allows. Too often, education has focused on rote learning and memorization, causing students to hold back from developing critical thinking and true independence. I wanted to build a place where students are inspired, not just taught. My vision was for a school where curiosity is celebrated, every child learns to take charge of their education, and they are prepared for life - not just for exams. aLphabet exists to help each student discover their potential and grow into an individual who can think for themselves, act with responsibility, and make a real difference in the world.”
                </blockquote>
                <p className="text-md text-primary font-semibold text-right mt-4">- Kavita Saraf, Head of School</p>
            </section>
          </AnimateOnScroll>

           <AnimateOnScroll>
                <section className="bg-card rounded-xl shadow-lg p-8 md:p-12 border h-full">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-center gap-4 justify-center mb-6">
                            <IoBookSharp className="h-8 w-8 text-accent" />
                            <h2 className="text-2xl md:text-3xl font-headline font-bold text-primary text-center">
                                IB Mission Statement
                            </h2>
                        </div>
                        <div className="text-muted-foreground text-center space-y-4 italic">
                            <p>
                                The International Baccalaureate® aims to develop inquiring, knowledgeable and caring young people who help to create a better and more peaceful world through intercultural understanding and respect.
                            </p>
                            <p>
                                To this end the organization works with schools, governments and international organizations to develop challenging programs of international education and rigorous assessment.
                            </p>
                            <p>
                                These programs encourage students across the world to become active, compassionate and lifelong learners who understand that other people, with their differences, can also be right.
                            </p>
                        </div>
                    </div>
                </section>
            </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
