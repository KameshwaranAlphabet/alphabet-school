
"use client";

import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "../ui/animate-on-scroll";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "../ui/button";

const programs = [
    {
        name: "Kindergarten",
        description: "Our early learning journey begins with 'Mom & me' and progresses through 'Toddlers', 'Discoverers', 'Explorers', and 'Learners'. These stages nurture curiosity through play and discovery, building a foundation for lifelong learning.",
        link: "/pathways/kindergarten",
        image: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/image%20100.png?alt=media&token=2817985c-e8ad-44cc-ab9a-74bfcd21b56f",
        imageHint: "primary education",
        hasExploreButton: true
    },
    {
        name: "Primary Years Programme",
        description: "The PYP builds on curiosity, transforming it into capability. Students develop independence, creativity and a sense of responsibility as they begin to see themselves as active contributors to both local and global communities.",
        link: "/pathways/primary-years-programme-pyp",
        image: "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/image%20100.png?alt=media&token=2817985c-e8ad-44cc-ab9a-74bfcd21b56f",
        imageHint: "primary education",
        hasExploreButton: true
    },
    {
        name: "Middle Years Programme",
        description: "The Middle Years Programme challenges learners to think critically, reflect deeply, and embrace complexity. By connecting classroom learning with real-world issues, students become adaptable thinkers and principled problem-solvers.",
        link: "/pathways/middle-years-programme-myp",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2Fmyp-programme-logo-e.png?alt=media&token=1d5c6ed0-c918-4f2a-b248-f37a4d92702e",
        imageHint: "secondary education",
        hasExploreButton: true
    },
    {
        name: "Diploma Programme",
        description: "The Diploma Programme is the pinnacle of the IB journey — inspiring, and transformative. Students graduate with more than academic excellence: they carry a global perspective, a strong moral compass, and a commitment to shaping a better world.",
        link: "/pathways/diploma-programme-dp",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2Fdp-programme-logo-en.png?alt=media&token=bd9b8068-cbfd-41fd-9f43-2fb7ca8740b6",
        imageHint: "diploma programme",
        hasExploreButton: true
    },
];

export default function ProgramsSection() {
    const plugin = React.useRef(
      Autoplay({ delay: 2000, stopOnInteraction: true })
    );

    return (
        <section className="py-12 md:py-16 bg-background">
            <div className="container mx-auto px-4">
                <AnimateOnScroll className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary">Our Programs</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                </AnimateOnScroll>
                <Carousel
                    plugins={[plugin.current]}
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.play}
                    className="w-full max-w-6xl mx-auto"
                >
                    <CarouselContent className="-ml-4">
                        {programs.map((program, index) => (
                            <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                                <div className="p-1 h-full">
                                    <Link href={program.link} className="group block w-full h-full" target={program.link.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                                        <Card className="bg-card rounded-lg overflow-hidden shadow-md group-hover:shadow-xl transition-shadow duration-300 h-full flex flex-col text-center px-4 pb-4 items-center justify-start">
                                            <div className="relative h-40 w-40 mb-0">
                                                <Image
                                                    src={program.image}
                                                    alt={`${program.name} Logo`}
                                                    fill
                                                    sizes="20vw"
                                                    className="object-contain"
                                                    data-ai-hint={program.imageHint}
                                                />
                                            </div>
                                            <div className="flex flex-col flex-grow justify-between p-2 pt-0">
                                                <div>
                                                    <h3 className="text-xl font-headline font-semibold text-primary -mt-4">{program.name}</h3>
                                                    <p className="text-muted-foreground text-sm leading-relaxed mt-2">{program.description}</p>
                                                </div>
                                                {program.hasExploreButton && (
                                                <div className="mt-4">
                                                  <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                    Explore
                                                  </Button>
                                                </div>
                                                )}
                                            </div>
                                        </Card>
                                    </Link>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="text-primary bg-background/60 hover:bg-background/90 border-0 shadow-lg"/>
                    <CarouselNext className="text-primary bg-background/60 hover:bg-background/90 border-0 shadow-lg" />
                </Carousel>
            </div>
        </section>
    );
}
