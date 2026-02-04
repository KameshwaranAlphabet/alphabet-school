
"use client";

import React, { useState } from 'react';
import Image from "next/image";
import AnimateOnScroll from '../ui/animate-on-scroll';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const accreditations = [
    { name: "Cambridge", description: "Cambridge Assessment International Education", logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2F8.png?alt=media&token=f3dac747-e5b5-4c60-8d9a-b33b3a67f4cf" },
    { name: "ICS", description: "International Curriculum Services", logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2F4.webp?alt=media&token=a3f0eaeb-5b9e-4b91-95d0-7b6ae3c161ee" },
    { name: "Skill India", description: "Skill India", logo: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2F3.png?alt=media&token=b1f79085-6a52-443a-a723-05e32028c418" },
    { name: "College Board", description: "Advanced Placement (AP) and SAT program provider", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand3.png?alt=media&token=5137381d-35de-4c08-b1b1-ef1373fe7c51" },
    { name: "TAISI", description: "The Association of International Schools of India", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand4.png?alt=media&token=cd648221-9dc2-433d-8cfd-dd84b9c04603" },
    { name: "UCAS", description: "Universities and Colleges Admissions Service (UK)", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand5.png?alt=media&token=529dac2b-309a-49f0-8998-199ee7cc554b" },
    { name: "NACAC", description: "National Association for College Admission Counseling", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand6.png?alt=media&token=bfac462c-1e43-4ee1-b536-ca743e357378" },
    { name: "International ACAC", description: "International Association for College Admission Counseling", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand7.png?alt=media&token=a4028798-26fe-442d-b913-b1f77870d8bf" },
    { name: "ISSO", description: "International Schools Sports Organization", logo: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/brand8.png?alt=media&token=865eb1b6-d3ac-49cd-894a-32c27ab07352" },
];

const duplicatedLogos = [...accreditations, ...accreditations];

export default function AccreditationsSection() {
    const [selectedLogo, setSelectedLogo] = useState<string | null>(null);

    return (
        <section className="py-12 md:py-16 bg-background w-full overflow-hidden">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Our Accreditations & Affiliations</h2>
                     <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                </AnimateOnScroll>
                
                <AnimateOnScroll delay={150}>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-12">
                        Our commitment to excellence is recognized by leading global education bodies.
                    </p>
                </AnimateOnScroll>

                <AnimateOnScroll delay={300}>
                    <TooltipProvider>
                        <div className="relative max-w-6xl mx-auto">
                          <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                              <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 animate-scroll hover:[animation-play-state:paused]">
                                  {duplicatedLogos.map((acc, index) => (
                                      <li key={index} className="group flex-shrink-0">
                                          <Tooltip>
                                              <TooltipTrigger asChild>
                                                  <div 
                                                    className="relative h-28 w-52 cursor-pointer"
                                                    onClick={() => setSelectedLogo(acc.logo)}
                                                  >
                                                      <Image 
                                                        src={acc.logo} 
                                                        alt={acc.name} 
                                                        fill 
                                                        sizes="(max-width: 768px) 30vw, 15vw" 
                                                        className="object-contain transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1"
                                                      />
                                                  </div>
                                              </TooltipTrigger>
                                              <TooltipContent>
                                                  <p>{acc.description}</p>
                                              </TooltipContent>
                                          </Tooltip>
                                      </li>
                                  ))}
                              </ul>
                          </div>
                        </div>
                    </TooltipProvider>
                </AnimateOnScroll>
            </div>
            
            <AnimatePresence>
                {selectedLogo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
                        onClick={() => setSelectedLogo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            className="relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedLogo}
                                alt="Enlarged accreditation logo"
                                width={500}
                                height={250}
                                className="object-contain bg-white p-4 rounded-lg shadow-2xl"
                            />
                            <button
                                onClick={() => setSelectedLogo(null)}
                                className="absolute -top-3 -right-3 bg-white text-black rounded-full p-1.5 shadow-lg hover:bg-gray-200 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
