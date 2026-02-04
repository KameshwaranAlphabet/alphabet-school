
"use client";

import Image from 'next/image';
import { Award, BookCheck, BrainCircuit, Users, Scale, Settings, Languages, FlaskConical, Landmark, BarChart, PenTool, Lightbulb, GraduationCap, CheckSquare, BarChart3, Users2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const dpCore = [
    {
        icon: BrainCircuit,
        title: "Theory of Knowledge (TOK)",
        description: "Students explore one of life’s biggest questions: How do we know what we know? By reflecting on perspectives, assumptions, and ideas across disciplines, they develop critical thinking and open-mindedness.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FDP%2FGrade%2011%20-titration.jpg?alt=media&token=96ff071e-b4a5-4634-871c-554e5475717f",
        imageHint: placeholderImages.dpTok.hint
    },
    {
        icon: BookCheck,
        title: "The Extended Essay (EE)",
        description: "A 4,000-word independent research project where students investigate a topic of personal interest, building university-level research and writing skills.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FDP%2FGrade%2011%20design%20%26%20tech%20exhibiton.jpg?alt=media&token=054fd389-9d96-4599-bd4f-0c246151ade3",
        imageHint: placeholderImages.dpEe.hint
    },
    {
        icon: Award,
        title: "Creativity, Activity, Service (CAS)",
        description: "Learning moves beyond the classroom as students engage in creative, physical, and service-oriented projects that make a real impact locally and globally.",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FDP%2FCreativity%2C%20Activity%2C%20Service%20(CAS).png?alt=media&token=b5b68103-d402-43c9-a0f4-8784b5f12990",
        imageHint: placeholderImages.dpCas.hint
    }
];

const subjectGroups = [
    {
        icon: Languages,
        title: "Group 1: Language A",
        subjects: "English A: Language and Literature",
        color: "group-1"
    },
    {
        icon: PenTool,
        title: "Group 2: Language B",
        subjects: "Tamil B, Hindi B, French ab initio, Spanish ab initio, Korean B (self-taught)",
        color: "group-2"
    },
    {
        icon: Users,
        title: "Group 3: Individuals & Societies",
        subjects: "Business Management, Global Politics, Economics, Psychology, ESS",
        color: "group-3"
    },
    {
        icon: FlaskConical,
        title: "Group 4: Sciences",
        subjects: "Biology, Physics, Chemistry, ESS, Computer Science, Design Technology",
        color: "group-4"
    },
    {
        icon: BarChart,
        title: "Group 5: Mathematics",
        subjects: "Analysis & Approaches (AA), Applications & Interpretation (AI)",
        color: "group-5"
    },
    {
        icon: Lightbulb,
        title: "Group 6: The Arts",
        subjects: "Film, Visual Arts",
        color: "group-6"
    }
];

export default function DPPageContent() {
  const { dpHero } = placeholderImages;
  const assessmentImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FDP%2FGrade%2011%20bio%20fat.jpg?alt=media&token=29c79d49-46c4-4d6d-92a4-48e0be4708a6", hint: "student discussing with teacher" };
  const dpModelImage = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FDP%2Fdp-model-en.png?alt=media&token=bc78e7c6-1f51-4639-a569-c61d5d0b97e3";

  return (
    <div className="bg-background text-foreground -mt-[96px]">
      <style jsx global>{`
        :root {
          --group-1-bg: hsl(220 80% 97%); --group-1-fg: hsl(220 90% 40%); --group-1-border: hsl(220 90% 60%);
          --group-2-bg: hsl(25 95% 95%); --group-2-fg: hsl(25 90% 40%); --group-2-border: hsl(25 90% 60%);
          --group-3-bg: hsl(150 70% 96%); --group-3-fg: hsl(150 80% 30%); --group-3-border: hsl(150 80% 50%);
          --group-4-bg: hsl(50 90% 95%); --group-4-fg: hsl(45 85% 40%); --group-4-border: hsl(45 85% 60%);
          --group-5-bg: hsl(340 80% 97%); --group-5-fg: hsl(340 80% 50%); --group-5-border: hsl(340 80% 70%);
          --group-6-bg: hsl(280 80% 97%); --group-6-fg: hsl(280 70% 50%); --group-6-border: hsl(280 70% 70%);
        }
        .bg-group-1 { background-color: var(--group-1-bg); } .text-group-1 { color: var(--group-1-fg); }
        .bg-group-2 { background-color: var(--group-2-bg); } .text-group-2 { color: var(--group-2-fg); }
        .bg-group-3 { background-color: var(--group-3-bg); } .text-group-3 { color: var(--group-3-fg); }
        .bg-group-4 { background-color: var(--group-4-bg); } .text-group-4 { color: var(--group-4-fg); }
        .bg-group-5 { background-color: var(--group-5-bg); } .text-group-5 { color: var(--group-5-fg); }
        .bg-group-6 { background-color: var(--group-6-bg); } .text-group-6 { color: var(--group-6-fg); }
      `}</style>
      {/* Hero Section */}
      <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
        <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full"
        >
            <Image
              src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FDiploma%20Programme%20Header.jpg?alt=media&token=694a6759-2153-4899-bf75-3c77f810094a"}
              alt="Graduating students celebrating their success"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={"dp"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
                  Diploma Programme
                </h1>
              </div>
            </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 space-y-20 md:space-y-28">
          
          {/* Introduction Section */}
           <AnimateOnScroll>
            <section className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <Dialog>
                    <DialogTrigger asChild>
                        <div className="relative w-full h-auto cursor-pointer hover:opacity-80 transition-opacity">
                            <Image
                                src={dpModelImage}
                                alt="DP Programme Model"
                                width={400}
                                height={400}
                                className="mx-auto"
                                data-ai-hint="DP model diagram"
                            />
                        </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl p-2 bg-transparent border-0 shadow-none">
                        <Image
                            src={dpModelImage}
                            alt="DP Programme Model"
                            width={800}
                            height={800}
                            className="w-full h-auto rounded-lg"
                        />
                    </DialogContent>
                </Dialog>
                <div className="text-center lg:text-left">
                  <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                      Transformative Experience for Ambitious Learners
                  </h2>
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                      <p>
                          The IB Diploma Programme at aLphabet is designed for ambitious, curious, and driven learners who want more than just good grades. It challenges students to think beyond textbooks, connect ideas across subjects, and apply their knowledge to real-world situations. 
                      </p>
                      <p>
                          Recognized by top universities worldwide, the DP is not only a rigorous academic pathway but also a transformative experience that builds independence, resilience, and a global perspective.
                      </p>
                  </div>
                </div>
            </section>
          </AnimateOnScroll>

           {/* DP Core Section */}
          <AnimateOnScroll>
            <section className="text-center">
               <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-12">The DP Core: Made of Three interconnected components</h2>
               <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  {dpCore.map((item, index) => (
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
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 text-white text-left">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="bg-white/10 p-3 rounded-full border border-white/20 backdrop-blur-sm">
                                        <item.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold drop-shadow-md">{item.title}</h3>
                                </div>
                                <p className="text-sm text-white/90 drop-shadow-sm max-w-md">{item.description}</p>
                            </div>
                        </div>
                      </AnimateOnScroll>
                  ))}
               </div>
            </section>
          </AnimateOnScroll>

          {/* Subject Groups Section */}
          <AnimateOnScroll>
            <section className="text-center">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Subject Groups</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto mb-12">
                  DP students choose courses from the following six subject groups, ensuring breadth and depth of knowledge.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {subjectGroups.map((group, index) => (
                  <AnimateOnScroll key={group.title} delay={index * 100}>
                    <div className="group relative rounded-xl shadow-lg p-6 h-56 flex flex-col justify-center items-center text-center transition-all duration-500 [transform-style:preserve-3d]">
                      {/* Front of Card */}
                      <div className={cn("absolute inset-0 w-full h-full flex flex-col justify-center items-center rounded-xl p-6 transition-all duration-500 [backface-visibility:hidden] group-hover:[transform:rotateY(180deg)]", `bg-${group.color}`)}>
                        <div className="p-4 rounded-full bg-white/50">
                           <group.icon className={cn("h-10 w-10", `text-${group.color}`)} />
                        </div>
                        <h3 className={cn("mt-4 text-lg font-bold", `text-${group.color}`)}>{group.title}</h3>
                      </div>
                      {/* Back of Card */}
                      <div className={cn("absolute inset-0 w-full h-full flex flex-col justify-center items-center rounded-xl p-6 transition-all duration-500 [backface-visibility:hidden] [transform:rotateY(180deg)] group-hover:[transform:rotateY(0deg)] bg-card border-2", `border-${group.color}`)}>
                        <h4 className={cn("text-lg font-bold mb-2", `text-${group.color}`)}>{group.title}</h4>
                        <p className="text-sm text-muted-foreground">{group.subjects}</p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>
            </section>
          </AnimateOnScroll>
            
          {/* Assessment Section */}
          <AnimateOnScroll>
            <section className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="lg:order-last relative h-96 rounded-2xl overflow-hidden shadow-xl">
                    <Image src={assessmentImage.src} alt="Student in discussion with teacher" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" data-ai-hint={assessmentImage.hint} />
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">A Balanced Approach to Assessment</h2>
                    <div className="text-muted-foreground space-y-4">
                        <p>Student performance is evaluated through a balanced system of examinations (50%) and continuous assessment (50%), ensuring learning is consistently measured and reinforced.</p>
                        
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-accent/10 p-3 rounded-full mt-1"><Users2 className="h-6 w-6 text-accent"/></div>
                                <div>
                                    <h4 className="font-semibold text-foreground">Quarterly Reviews (Grade 11)</h4>
                                    <p className="text-sm">Every student’s progress is reviewed across academics, skills, and well-being through homeroom, mentor, and coordinator feedback.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <div className="bg-accent/10 p-3 rounded-full mt-1"><CheckSquare className="h-6 w-6 text-accent"/></div>
                                <div>
                                    <h4 className="font-semibold text-foreground">Continuous & Mock Assessments</h4>
                                    <p className="text-sm">Mastery Checks, Midterms, and year-end reports, with mock exams in Grade 12 to ensure thorough preparation.</p>
                                </div>
                            </div>
                             <div className="flex items-start gap-4">
                                <div className="bg-accent/10 p-3 rounded-full mt-1"><BarChart3 className="h-6 w-6 text-accent"/></div>
                                <div>
                                    <h4 className="font-semibold text-foreground">Holistic Development</h4>
                                    <p className="text-sm">Feedback includes student self-reflection, ATL skill ratings, and specific core (TOK, CAS, EE) component evaluations.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
          </AnimateOnScroll>

          {/* Call to Action Section */}
          <AnimateOnScroll>
            <section className="bg-card rounded-2xl p-12 text-center shadow-lg border">
              <GraduationCap className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-3xl font-headline font-bold text-primary mb-4">
                Launch Your Future
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                The DP unifies learning and helps students become curious, reflective thinkers who can navigate a complex world. Discover where our graduates go.
              </p>
              <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6">
                <Link href="/university-and-beyond/ib-results-and-university-placements">See University Placements</Link>
              </Button>
            </section>
          </AnimateOnScroll>
        </div>
      </main>
    </div>
  );
}
