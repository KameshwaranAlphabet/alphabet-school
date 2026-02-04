"use client";

import Image from 'next/image';
import { 
    BookCopy, Globe, Rocket, Users, Scale, Settings, Languages, FlaskConical, Landmark, 
    BarChart, PenTool, Award, PersonStanding, MonitorPlay, HandHeart, BookHeart,
    Brain, Search, Lightbulb, Zap, CheckCircle, ArrowRight, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import React from 'react';
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

const globalContexts = [
    { icon: Users, title: "Identities & Relationships", image: placeholderImages.gcIdentities.src, imageHint: placeholderImages.gcIdentities.hint },
    { icon: Landmark, title: "Orientation in Space and Time", image: placeholderImages.gcOrientation.src, imageHint: placeholderImages.gcOrientation.hint },
    { icon: PenTool, title: "Personal & Cultural Expression", image: placeholderImages.gcExpression.src, imageHint: placeholderImages.gcExpression.hint },
    { icon: Rocket, title: "Scientific & Technical Innovation", image: placeholderImages.gcInnovation.src, imageHint: placeholderImages.gcInnovation.hint },
    { icon: Globe, title: "Globalization & Sustainability", image: placeholderImages.gcGlobalization.src, imageHint: placeholderImages.gcGlobalization.hint },
    { icon: Scale, title: "Fairness & Development", image: placeholderImages.gcFairness.src, imageHint: placeholderImages.gcFairness.hint }
];

const subjectGroups = [
    { icon: Languages, name: "Language Acquisition", details: "Hindi, French. Tamil is taught to all for listening and speaking (non-assessed)." },
    { icon: BookCopy, name: "Language & Literature", details: "English" },
    { icon: Users, name: "Individuals and Societies", details: "Grades 6-8; Integrated Humanities in Grades 9-10" },
    { icon: FlaskConical, name: "Sciences", details: "Physics, Chemistry, Biology. Choice between Physics & Biology in Grade 10." },
    { icon: BarChart, name: "Mathematics", details: "Standard/Extended options in Grades 9-10" },
    { icon: PenTool, name: "Arts", details: "Visual, Music, Media" },
    { icon: PersonStanding, name: "Physical & Health Education", details: "Holistic well-being and strategic play" },
    { icon: Settings, name: "Design", details: "Innovative problem-solving and prototyping" }
];

const pillars = [
    { title: "Approaches To Learning (ATLs)", description: "Developing skills for critical thinking, communication, and self-management.", image: placeholderImages.pillarLearning.src, imageHint: placeholderImages.pillarLearning.hint, icon: Brain },
    { title: "Approaches To Teaching", description: "Guiding students with inquiry-based methods and real-world contexts.", image: placeholderImages.pillarTeaching.src, imageHint: placeholderImages.pillarTeaching.hint, icon: Search },
    { title: "Global Contexts", description: "Connecting learning to shared human experiences and global challenges.", image: placeholderImages.pillarContexts.src, imageHint: placeholderImages.pillarContexts.hint, icon: Globe },
    { title: "Concepts", description: "Building deep understanding through big, transferable ideas.", image: placeholderImages.pillarConcepts.src, imageHint: placeholderImages.pillarConcepts.hint, icon: Lightbulb }
]

export default function MYPPageContent() {
  const { mypSubjects } = placeholderImages;
  const assessmentImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FMYP%2FCriterion-Related%20Assessment.jpeg?alt=media&token=2157ca73-1c16-4661-a5e7-f8d06cb19dd7", hint: "student presenting project" };
  const mypModelImage = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FPathways%2FMYP%2Fmyp-model-en.png?alt=media&token=cc531c8d-4d8d-4daa-a8d0-9131571a2b83";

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
              src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FPathways%2FMiddle%20Years%20Programme%20Header.jpg?alt=media&token=e704343d-ef7e-4cfe-8cde-cc74d50d2e2f"}
              alt="Middle school students collaborating"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={""}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-lg text-white">
                  Middle Years Programme (MYP)
                </h1>
              </div>
            </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-24 bg-background relative">
        <div className="container mx-auto px-4 space-y-20 md:space-y-32">
          
          {/* Introduction Section */}
           <AnimateOnScroll>
            <section className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                <Dialog>
                    <DialogTrigger asChild>
                        <div className="relative w-full h-auto cursor-pointer hover:opacity-80 transition-opacity">
                            <Image
                                src={mypModelImage}
                                alt="MYP Programme Model"
                                width={400}
                                height={400}
                                className="mx-auto"
                                data-ai-hint="MYP model diagram"
                            />
                        </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-3xl p-2 bg-transparent border-0 shadow-none">
                        <Image
                            src={mypModelImage}
                            alt="MYP Programme Model"
                            width={800}
                            height={800}
                            className="w-full h-auto rounded-lg"
                        />
                    </DialogContent>
                </Dialog>
                <div className="text-center lg:text-left space-y-6">
                    <h2 className="text-2xl md:text-3xl font-serif italic text-primary">
                        Service, Action and Personal Project – Learning Through Impact
                    </h2>
                    <div className="text-base text-muted-foreground leading-relaxed space-y-4">
                        <p>
                            From Grade 6 to 10, students engage in meaningful community service and self-driven projects that build empathy, responsibility, and real-world problem-solving skills. Through the Community Project and Personal Project, they create impactful outcomes, reflect deeply on their learning, and develop as confident changemakers.
                        </p>
                    </div>
                </div>
            </section>
          </AnimateOnScroll>

          {/* Pillars Section */}
          <section>
            <AnimateOnScroll className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Four Pillars</h2>
                <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">These core elements guide our inquiry-led approach and foster student agency.</p>
            </AnimateOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {pillars.map((pillar, index) => (
                    <AnimateOnScroll key={pillar.title} delay={index * 100}>
                    <div className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden h-full flex flex-col group hover:shadow-xl transition-all">
                        <div className="relative h-48 w-full">
                            <Image
                                src={pillar.image}
                                alt={pillar.title}
                                fill
                                sizes="(max-width: 640px) 100vw, 25vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                data-ai-hint={pillar.imageHint}
                            />
                        </div>
                        <div className="p-6 flex-grow">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-accent/10 rounded-lg">
                                    <pillar.icon className="h-5 w-5 text-accent" />
                                </div>
                                <h3 className="font-bold text-lg text-primary leading-tight">{pillar.title}</h3>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                        </div>
                    </div>
                    </AnimateOnScroll>
                ))}
            </div>
          </section>

          {/* Global Contexts Section */}
          <AnimateOnScroll>
            <section className="text-center">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Six Global Contexts</h2>
              <p className="text-muted-foreground max-w-3xl mx-auto mb-12 text-lg">
                Just as the Primary Years Programme uses transdisciplinary themes to foster big-picture thinking, in the MYP these are transformed into Global Contexts. These act as lenses through which students inquire into subject knowledge while building conceptual understanding, making learning both relevant and impactful.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
                {globalContexts.map((context, index) => (
                  <AnimateOnScroll key={index} delay={index * 75}>
                     <motion.div
                      className="relative h-48 md:h-56 rounded-xl overflow-hidden shadow-lg group border border-border"
                      whileHover={{ y: -5 }}
                    >
                      <Image
                          src={context.image}
                          alt={context.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          data-ai-hint={context.imageHint}
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 transition-all duration-300 group-hover:bg-black/60">
                          <div className="text-center">
                              <div className="inline-block bg-white/20 text-white p-3 rounded-full mb-2 backdrop-blur-sm border border-white/30">
                                  <context.icon className="h-6 w-6" />
                              </div>
                              <h3 className="font-bold text-white text-sm md:text-base text-center drop-shadow-md">{context.title}</h3>
                          </div>
                      </div>
                    </motion.div>
                  </AnimateOnScroll>
                ))}
              </div>
            </section>
          </AnimateOnScroll>

          {/* Subject Groups & Inquiry Section */}
          <AnimateOnScroll>
            <section>
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Inquiry Across Eight Subjects</h2>
                  <p className="text-muted-foreground mt-4 max-w-3xl mx-auto text-lg">
                      Each unit is framed by a Statement of Inquiry, connecting knowledge to a global context. Personal experiences become entry points into deeper investigations, leading learners to apply understanding to real-world situations.
                  </p>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                   <div className="relative h-96 lg:h-[32rem] rounded-3xl overflow-hidden shadow-2xl">
                        <Image
                            src={mypSubjects.src}
                            alt="Students in a science project"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                            data-ai-hint={mypSubjects.hint}
                        />
                    </div>
                   <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {subjectGroups.map(subject => (
                              <div key={subject.name} className="flex items-start gap-3 p-4 bg-card rounded-xl border border-border shadow-sm">
                                  <div className="bg-accent/10 p-2 rounded-lg mt-1 shrink-0">
                                     <subject.icon className="h-5 w-5 text-accent" />
                                  </div>
                                 <div>
                                    <p className="font-bold text-primary text-sm">{subject.name}</p>
                                    {subject.details && <p className="text-xs text-muted-foreground mt-1 leading-tight">{subject.details}</p>}
                                 </div>
                              </div>
                          ))}
                      </div>
                       <Card className="bg-primary/5 border-primary/20">
                           <CardContent className="p-4 flex items-center gap-4">
                               <RefreshCw className="h-6 w-6 text-primary shrink-0" />
                               <p className="text-sm text-muted-foreground">
                                   <strong>Inter-Disciplinary Unit (IDU):</strong> Our students engage with one IDU every academic year, fostering connections across different fields of study.
                               </p>
                           </CardContent>
                       </Card>
                   </div>
                </div>
            </section>
          </AnimateOnScroll>
            
            {/* Assessment Section */}
             <AnimateOnScroll>
                <section className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="lg:order-last relative h-96 md:h-[30rem] rounded-3xl overflow-hidden shadow-2xl">
                        <Image src={assessmentImage.src} alt="Student presenting work" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" data-ai-hint={assessmentImage.hint} />
                    </div>
                    <div>
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary mb-6">Criterion-Related Assessment</h2>
                        <div className="text-muted-foreground space-y-6 text-lg">
                            <p>Assessment in the MYP focuses on building skills, deep understanding, and reflection. We use a balanced approach to measure how students' thinking is evolving.</p>
                            
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-foreground">Formative Feedback</p>
                                        <p className="text-sm">Ongoing feedback to guide learning and skill development in every subject.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-foreground">Summative Tasks</p>
                                        <p className="text-sm">End-of-unit evaluations that measure achievement against IB criteria.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-foreground">Unit Showcases</p>
                                        <p className="text-sm">Held twice a year, these dynamic events allow students to present their work to the community.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-foreground">Concept-Driven Assessments</p>
                                        <p className="text-sm">End-of-semester assessments that ensure deep understanding and prepare students for future success.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AnimateOnScroll>

          {/* Call to Action Section */}
          <AnimateOnScroll>
            <section className="bg-primary/5 rounded-[2rem] p-12 text-center border-2 border-dashed border-primary/20">
              <Zap className="h-12 w-12 text-accent mx-auto mb-4" />
              <h2 className="text-3xl font-headline font-bold text-primary mb-4">
                Resilience and Readiness
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
                Through bold design projects, artistic expression, and intellectual challenge, MYP students grow into resilient and ready changemakers.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full">
                    <Link href="/enrollment/visit-us">Schedule a Tour</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="rounded-full">
                    <Link href="/pathways/diploma-programme-dp">Next: Diploma Programme <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
              </div>
            </section>
          </AnimateOnScroll>
        </div>
      </main>
    </div>
  );
}
