"use client";

import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';

const accreditations = [
  {
    name: 'IB Continuum World School',
    logo: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAccreditation%2FIB%20and%20Continuum.png?alt=media&token=ec35c14f-6c36-41ea-8240-3eb72e0c1f3f',
    description: (
      <>
        <p className="mb-4">
          We are proud to be an <Link href="https://www.ibo.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">IB Continuum World School</Link>, offering the complete International Baccalaureate pathway - from the Early Years in the PYP, and Primary Years Programme (PYP) through the Middle Years Programme (MYP) and culminating in the Diploma Programme (DP).
        </p>
        <p>
          This continuum empowers our learners to grow as inquirers, thinkers and compassionate global citizens, equipped with the skills and mindset to thrive in an ever-changing world. Being a part of a complete IB school means your child experiences a seamless, future-ready education journey - one that builds character, confidence, and curiosity at every stage.
        </p>
      </>
    ),
    logoHint: "International Baccalaureate logo",
    link: "https://www.ibo.org/"
  },
  {
    name: 'Middle States Association (MSA)',
    logo: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAccreditation%2FMSA.png?alt=media&token=93ce387a-be90-4f8e-a303-66f9b4767c73',
    description: (
      <>
        <p className="mb-4">
          <Link href="https://msa-cess.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Middle States Association</Link>, based out of the United States was founded in 1887, and is a respected, effective, and time-tested methodology for school growth. It is an ongoing, voluntary cycle of comprehensive internal and external assessments, short- and long-term strategic planning, and periodic reporting sustained by professional partnership and support.
        </p>
        <p className="mb-4">
        It is intended to serve as a framework for schools to meet their own unique goals for student learning while maintaining alignment with research-based Standards for Accreditation that define the characteristics of high-quality, effective learning communities.
        </p>
        <p>
          The accreditation helps students obtain the United States (US) High-School Diploma - MSA, along with the IB DP Certificate once they graduate from Grade XII. As an MSA accredited school, aLphabet is recognised as a leader in providing academic excellence. Continuing to be an IB Continuum School, we will provide graduates of IB DP with two graduating certificates - The IB DP Certificate and the aLphabet Diploma (MSA).
        </p>
      </>
    ),
    logoHint: "Middle States Association logo",
    link: "https://msa-cess.org/"
  },
];

export default function AccreditationContent() {
  const { accreditationHero } = placeholderImages;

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
              src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FAccreditation%20Header.jpg?alt=media&token=86b8ad6a-7103-4e43-8248-b2a3ee0932f4"}
              alt="Accreditation"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={accreditationHero.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                  Accreditation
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
              <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                A Testament to Our Commitment to Excellence
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our accreditations from world-renowned educational bodies are a hallmark of our high standards. They ensure that our curriculum, teaching methodologies, and school environment meet rigorous international benchmarks for quality and continuous improvement.
              </p>
            </section>
          </AnimateOnScroll>

          {accreditations.map((acc, index) => (
            <AnimateOnScroll key={acc.name} delay={index * 150}>
              <section className="grid lg:grid-cols-3 gap-8 md:gap-12 items-center bg-card p-8 rounded-2xl shadow-lg border">
                <div className="lg:col-span-1 flex justify-center">
                  <div className="relative h-28 w-64">
                    <Image 
                      src={acc.logo} 
                      alt={`${acc.name} Logo`} 
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-contain"
                      data-ai-hint={acc.logoHint}
                    />
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-headline font-bold text-primary mb-4">{acc.name}</h2>
                  <div className="text-muted-foreground prose prose-p:mb-4 prose-a:text-primary prose-a:font-semibold hover:prose-a:underline">
                    {acc.description}
                  </div>
                  <Button asChild variant="outline" className="mt-4">
                      <Link href={acc.link} target="_blank" rel="noopener noreferrer">
                          Visit {acc.name.includes("IB") ? "IBO" : "MSA"} <ExternalLink className="ml-2 h-4 w-4" />
                      </Link>
                  </Button>
                </div>
              </section>
            </AnimateOnScroll>
          ))}

          <AnimateOnScroll>
            <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-primary">Explore Our Global Network</h3>
                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                  Our affiliations connect us with a global community of educators and institutions, enriching the learning experience for our students.
                </p>
              </div>
              <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                <Link href="/about-alphabet/partnerships/affiliations">View Affiliations <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
    
