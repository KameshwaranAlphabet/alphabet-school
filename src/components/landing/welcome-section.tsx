"use client";

import Image from "next/image";
import AnimateOnScroll from "../ui/animate-on-scroll";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const galleryRow1Images = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller1.webp?alt=media&token=3ee9c293-06cc-469b-aac7-dd44e32758dc", hint: "students collaborating classroom" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller2.webp?alt=media&token=d295eb2c-a3f9-473c-b012-0b7b5699e02b", hint: "child painting art" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller3.webp?alt=media&token=37dd09c2-448c-4d63-b29e-223f9d0daff6", hint: "student science experiment" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller4.webp?alt=media&token=f170e112-5ee9-4020-96a7-85351a13763f", hint: "kids playing sports" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller5.webp?alt=media&token=1288c086-f3fd-4626-bdfb-ff7b1060fd12", hint: "teacher helping student" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller6.webp?alt=media&token=693681ec-761c-4f15-baf5-b06e7a1e82ef", hint: "students reading library" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller7.webp?alt=media&token=421767ec-059b-4f41-a8ee-ac1cc9739e40", hint: "group project presentation" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller8.webp?alt=media&token=e800219a-76fa-4c08-aaac-933d6f8d58fa", hint: "robotics club" },
];

const galleryRow2Images = [
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller9.webp?alt=media&token=87b5e219-1d60-418a-9ba1-6046534b5de4", hint: "students learning" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller10.webp?alt=media&token=2bf277e6-96a2-4603-85a8-c961e0a4f8c8", hint: "classroom activity" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller11.webp?alt=media&token=1f85a004-c0de-4244-b872-195d09a0ea8c", hint: "school event" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller13.webp?alt=media&token=c5ab2cb1-0a2a-4831-be65-b652f7f97369", hint: "students outdoors" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller14.webp?alt=media&token=2b273937-048c-43ae-b2ea-d4c9e4ea3756", hint: "art class" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller15.webp?alt=media&token=5767452c-e53a-4414-9e13-fbc4d0de0b15", hint: "science lab" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller8.webp?alt=media&token=e800219a-76fa-4c08-aaac-933d6f8d58fa", hint: "performance stage" },
    { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FWelcome%20to%20aLphabet!%2FScroller16.webp?alt=media&token=ac94d87c-27c4-4764-94dd-715d213e54e0", hint: "sports day" }
];


const galleryRow1 = [...galleryRow1Images, ...galleryRow1Images];
const galleryRow2 = [...galleryRow2Images, ...galleryRow2Images];


const ScrollingGallery = ({ images, duration = 80, direction = 'left' }: { images: {src: string, hint: string}[], duration?: number, direction?: 'left' | 'right' }) => (
    <div className="group w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]">
        <ul className={cn("flex items-center justify-center md:justify-start [&_li]:mx-4 group-hover:[animation-play-state:paused]", direction === 'left' ? 'animate-scroll' : 'animate-scroll-reverse')} style={{ animationDuration: `${duration}s` }}>
            {images.map((image, index) => (
                <li key={index} className="flex-shrink-0">
                    <div className="relative h-48 w-72 rounded-xl overflow-hidden shadow-lg">
                        <Image
                            src={image.src}
                            alt={image.hint}
                            fill
                            sizes="(max-width: 768px) 50vw, 25vw"
                            className="object-cover"
                            data-ai-hint={image.hint}
                        />
                    </div>
                </li>
            ))}
        </ul>
    </div>
);

export default function WelcomeSection() {
    return (
        <section id="welcome-section" className="relative pt-8 bg-background overflow-hidden">
             <div className="absolute top-0 left-0 w-full overflow-hidden leading-none -mt-1 md:hidden">
                <svg
                    data-name="Layer 1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                    className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[150px] fill-background"
                >
                    <path
                        d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                    ></path>
                </svg>
            </div>
            <div className="container mx-auto px-4 space-y-12">
                <AnimateOnScroll delay={100}>
                    <div className="max-w-4xl mx-auto text-center bg-background/80 backdrop-blur-sm p-8 my-8 rounded-xl">
                        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary leading-tight">
                            Welcome to aLphabet!
                        </h1>
                         <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                        <div className="text-lg mt-6 text-foreground/80 leading-relaxed">
                            <p>
                                As one of the best schools in Chennai, aLphabet is an accredited IB Continuum School where learning is woven into life itself. We nurture curious, compassionate, and internationally minded learners who see beyond academics to question, explore, and shape the world with purpose. Every child’s unique spark is honored – igniting inquisitiveness, inspiring bold thinking, and empowering them to grow into changemakers who are resilient, embrace diversity, build bridges across cultures, and act with integrity to create a healthier, more connected world.
                            </p>
                        </div>
                    </div>
                </AnimateOnScroll>
                
                <AnimateOnScroll>
                    <div className="relative w-full space-y-4">
                      <div className="absolute inset-0 bg-background/10 z-10 pointer-events-none"></div>
                      <div className="relative space-y-4">
                        <ScrollingGallery images={galleryRow1} duration={80} direction="left" />
                        <ScrollingGallery images={galleryRow2} duration={95} direction="right" />
                      </div>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
