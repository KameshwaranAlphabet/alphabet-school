"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import placeholderImages from "@/lib/placeholder-images.json";
import { ArrowRight, School } from "lucide-react";
import AnimateOnScroll from "@/components/ui/animate-on-scroll";
import Link from "next/link";

const tourStops = [
  {
    id: "classrooms",
    title: "Modern Classrooms",
    desc: "Bright, technology-enabled spaces designed for collaborative and inquiry-based learning.",
    img: placeholderImages.vtClassroom.src,
    hint: placeholderImages.vtClassroom.hint
  },
  {
    id: "library",
    title: "Knowledge Hub",
    desc: "Our library is a vibrant center for research, reading, and quiet study, inspiring curiosity and independent exploration.",
    img: placeholderImages.vtLibrary.src,
    hint: placeholderImages.vtLibrary.hint
  },
  {
    id: "sports",
    title: "Sports & Fitness",
    desc: "From basketball courts to open fields, our facilities support holistic growth, teamwork, and a healthy lifestyle.",
    img: placeholderImages.vtSports.src,
    hint: placeholderImages.vtSports.hint
  },
  {
    id: "auditorium",
    title: "Performing Arts",
    desc: "A professional auditorium where creativity, drama, and music come alive on stage, building student confidence.",
    img: placeholderImages.vtAuditorium.src,
    hint: placeholderImages.vtAuditorium.hint
  },
];

const TabButton = ({ id, selected, onSelect, children }: { id: string, selected: boolean, onSelect: () => void, children: React.ReactNode }) => {
    return (
        <button
            onClick={onSelect}
            className={`relative w-full px-3 py-2.5 text-sm sm:text-base font-medium transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                selected ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
        >
            <span className="relative z-10">{children}</span>
            {selected && (
                <motion.div
                    layoutId="tourTab"
                    className="absolute inset-0 bg-primary/10 rounded-md"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}
        </button>
    );
};

export default function VirtualTourContent() {
  const [selectedTab, setSelectedTab] = useState(tourStops[0]);
  const title = "Virtual Tour";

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
              src={placeholderImages.vtCover.src}
              alt={title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
              data-ai-hint={placeholderImages.vtCover.hint}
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
            <AnimateOnScroll>
                <section className="max-w-4xl mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                        Explore Our Campus From Anywhere
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Step inside aLphabet International School and discover the vibrant spaces where our students learn, create, and grow. Use the tabs below to navigate through different areas of our campus.
                    </p>
                </section>
            </AnimateOnScroll>
            
            <AnimateOnScroll>
                 <section className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8 bg-muted p-2 rounded-lg">
                        {tourStops.map((stop) => (
                            <TabButton
                                key={stop.id}
                                id={stop.id}
                                selected={selectedTab.id === stop.id}
                                onSelect={() => setSelectedTab(stop)}
                            >
                                {stop.title}
                            </TabButton>
                        ))}
                    </div>

                    <div className="relative w-full aspect-video md:aspect-[16/10] overflow-hidden rounded-2xl shadow-2xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedTab.id}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src={selectedTab.img}
                                    alt={selectedTab.title}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={selectedTab.hint}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white">
                                    <h3 className="text-2xl md:text-3xl font-bold drop-shadow-md">{selectedTab.title}</h3>
                                    <p className="text-sm md:text-base max-w-lg mt-1 text-white/90 drop-shadow">
                                        {selectedTab.desc}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </section>
            </AnimateOnScroll>

            <AnimateOnScroll>
                <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                    <School className="h-12 w-12 text-accent mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-primary">Experience It in Person</h3>
                    <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                        A virtual tour is a great start, but nothing compares to seeing our campus firsthand. We invite you to schedule a visit.
                    </p>
                    <Button asChild size="lg" className="glass-cta">
                       <Link href="/enrollment/visit-us">
                        Schedule a Visit <ArrowRight className="ml-2 h-5 w-5" />
                       </Link>
                    </Button>
                </div>
            </AnimateOnScroll>
        </div>
      </div>
    </div>
  );
}
