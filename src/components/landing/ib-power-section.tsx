
"use client";

import { Lightbulb, Globe, Heart, ArrowRight } from "lucide-react";
import AnimateOnScroll from "../ui/animate-on-scroll";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { motion } from "framer-motion";

export default function IbPowerSection() {
    return (
        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4">
                <AnimateOnScroll className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">The Power of IB</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                </AnimateOnScroll>
                
                <AnimateOnScroll>
                    <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                        <div className="relative w-full h-80 lg:h-96">
                            <Image
                                src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FLanding%20Page%2FThe%20Power%20of%20IB%2Fpowerofib-image.webp?alt=media&token=175786da-b570-44d6-8a75-8fa0256cf269"
                                alt="Graduating students throwing their caps in the air"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-contain"
                                data-ai-hint="graduating students celebration"
                            />
                        </div>

                        <div className="relative text-center lg:text-left">
                            <p className="text-xl md:text-2xl text-foreground font-serif italic mb-6">
                                “What if education wasn't about answers, but about igniting questions that change the world?”
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                The International Baccalaureate is more than a curriculum — it is a philosophy of learning that empowers students to think critically, act compassionately, and navigate complexity with purpose. The IB continuum of programmes are designed to develop well-rounded individuals who can respond to today’s challenges with optimism and an open mind. At aLphabet, IB learners grow through inquiry, reflection, and global mindedness, discovering not just what to learn, but how to learn — and why it matters.
                            </p>
                             <Button size="lg" asChild>
                                <Link href="/pathways/the-international-baccalaureate">
                                    Learn More <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
