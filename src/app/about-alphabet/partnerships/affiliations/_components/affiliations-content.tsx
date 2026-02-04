"use client";

import Image from 'next/image';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { Button } from '@/components/ui/button';
import { ArrowRight, ExternalLink } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { motion } from 'framer-motion';

const affiliations = [
  {
    name: 'College Board',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FCollegeBoard.jpg?alt=media&token=889425ed-8530-4b3d-b355-767a0f177834",
    logoHint: "College Board logo",
    description: "As a College Board member school, we offer students access to globally recognized programs like the SAT, opening doors to top universities worldwide.",
    href: "https://www.collegeboard.org/"
  },
  {
    name: 'The Association of International Schools of India (TAISI)',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FTAISI.jpg?alt=media&token=6226f2ae-f31c-41ce-9a90-41f5b7ed5415",
    logoHint: "TAISI logo",
    description: "Through our membership in TAISI, we collaborate with leading international schools across India, sharing best practices and enriching our students’ learning experiences.",
    href: "https://www.taisi.org/"
  },
  {
    name: 'Universities and College Admissions Services (UCAS)',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FUCAS.jpg?alt=media&token=85bed7e0-5514-46b1-9e6e-1b2e8e061918",
    logoHint: "UCAS logo",
    description: "Our UCAS affiliation streamlines the application process for students aspiring to study in the United Kingdom, ensuring guidance and recognition at every step.",
    href: "https://www.ucas.com/"
  },
  {
    name: 'National Association for College Admission Counseling (NACAC)',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FNACAC.jpg?alt=media&token=fb93decb-2b3a-456b-981a-089b45e99e9f",
    logoHint: "NACAC logo",
    description: "Membership in NACAC connects us to a global network of admission professionals, strengthening the support we provide families in navigating higher education pathways.",
    href: "https://www.nacacnet.org/"
  },
  {
    name: 'International Association for College Admission Counseling (ACAC)',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FACAC.jpg?alt=media&token=ca70f2e3-8c28-4f6f-83c7-c4ff3a934dba",
    logoHint: "International ACAC logo",
    description: "Being part of International ACAC ensures our students benefit from worldwide expertise in university counseling and global admissions trends.",
    href: "https://www.internationalacac.org/"
  },
  {
    name: 'International Schools Sports Organization (ISSO)',
    logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FISSO.jpg?alt=media&token=cc5ecd3a-1358-49ee-a001-d1119af098dd",
    logoHint: "ISSO logo",
    description: "ISSO membership helps aLphabet play a pivotal role in the realm of school sports by fostering athletic talent and cultivating a strong sports culture.",
    href: "https://www.isso.co.in/"
  }
];

const satCentre = {
    name: "Scholastic Assessment Test (SAT)",
    description: "aLphabet is a SAT test center. We provide our students and others in the community the convenience of taking this globally recognized exam right on our campus.",
    image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FAffiliations%2FSAT%20Banner%20(1).jpg?alt=media&token=5e104810-314f-4f7b-b7f2-52eeb7edc118",
    imageHint: "SAT exam logo"
}

export default function AffiliationsContent() {
  const { affiliationsHero } = placeholderImages;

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
              src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FOur%20Affiliations%20Header.jpg?alt=media&token=0ba2274e-b5e7-430a-9a52-550f758556eb"}
              alt="Affiliations"
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={affiliationsHero.hint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                  Our Affiliations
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
                Connecting Our Learners to a World of Opportunity
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our affiliations with leading national and international organizations expand opportunities for our students, enhance professional development for our faculty, and ensure our programs meet the highest global standards.
              </p>
            </section>
          </AnimateOnScroll>

          {affiliations.map((aff, index) => (
            <AnimateOnScroll key={aff.name} delay={index * 150}>
              <section className="grid lg:grid-cols-3 gap-8 md:gap-12 items-center bg-card p-8 rounded-2xl shadow-lg border">
                <div className={`lg:col-span-1 flex justify-center ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                  <a href={aff.href} target="_blank" rel="noopener noreferrer" className="relative h-28 w-64 hover:opacity-80 transition-opacity">
                    <Image 
                      src={aff.logo} 
                      alt={`${aff.name} Logo`} 
                      fill
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      className="object-contain"
                      data-ai-hint={aff.logoHint}
                    />
                  </a>
                </div>
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-headline font-bold text-primary mb-4">{aff.name}</h2>
                  <div className="text-muted-foreground prose prose-p:mb-4 prose-a:text-primary prose-a:font-semibold hover:prose-a:underline">
                    {aff.description}
                  </div>
                   <a href={aff.href} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-semibold mt-4 inline-flex items-center">
                    Visit Website <ExternalLink className="ml-1 h-4 w-4" />
                   </a>
                </div>
              </section>
            </AnimateOnScroll>
          ))}

          {/* SAT Section */}
            <AnimateOnScroll>
                <section className="grid lg:grid-cols-2 gap-12 items-center bg-card p-8 rounded-2xl shadow-lg border">
                     <div className="relative h-80 rounded-xl overflow-hidden">
                        <Image
                            src={satCentre.image}
                            alt={satCentre.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                            data-ai-hint={satCentre.imageHint}
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-headline font-bold text-primary mb-4">{satCentre.name}</h2>
                        <p className="text-muted-foreground mb-6">
                            {satCentre.description}
                        </p>
                        <Button asChild>
                            <Link href="/university-and-beyond/sat-exam-centre">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>
                </section>
            </AnimateOnScroll>


          <AnimateOnScroll>
            <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-primary">A Mark of Quality</h3>
                <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
                  Our accreditations are a testament to our commitment to educational excellence and continuous improvement.
                </p>
              </div>
              <Button asChild size="lg" className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0 text-lg px-8 py-6 rounded-full">
                <Link href="/about-alphabet/partnerships/accreditation">View Accreditations <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
