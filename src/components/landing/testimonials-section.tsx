
"use client";

import React from 'react';
import Image from 'next/image';
import AnimateOnScroll from '../ui/animate-on-scroll';
import { Card, CardContent } from '../ui/card';
import { motion } from 'framer-motion';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';

interface Testimonial {
    id: string;
    name: string;
    role: string;
    quote: string;
    avatar: string;
    rating: number;
}

const StarRating = ({ rating }: { rating: number }) => {
    const starVariants = {
        initial: { opacity: 0, scale: 0.5, rotateZ: -45 },
        animate: (i: number) => ({
            opacity: 1,
            scale: 1,
            rotateZ: 0,
            transition: {
                type: 'spring',
                stiffness: 260,
                damping: 15,
                delay: 0.5 + i * 0.1,
            },
        }),
    };

    return (
        <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    custom={i}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={starVariants}
                >
                    <svg
                        className={`w-5 h-5 ${i < rating ? 'text-accent' : 'text-gray-300'}`}
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

const TestimonialsSection = () => {
    const firestore = useFirestore();
    const testimonialsCollectionRef = useMemoFirebase(
      () => collection(firestore, 'testimonials'),
      [firestore]
    );
    const { data: testimonials, isLoading } = useCollection<Testimonial>(testimonialsCollectionRef);

    const duplicatedTestimonials = testimonials ? [...testimonials, ...testimonials] : [];

    return (
        <section id="testimonials" className="py-12 md:py-16 bg-card">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Testimonials</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-12">
                        Hear directly from our students, parents, and alumni about their experiences at aLphabet.
                    </p>
                </AnimateOnScroll>
                <AnimateOnScroll delay={150}>
                    <div
                        className="group relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)]"
                    >
                        <div className="flex w-max items-stretch animate-scroll group-hover:[animation-play-state:paused]">
                            {isLoading ? (
                                [...Array(3)].map((_, index) => (
                                    <div key={index} className="flex-shrink-0 w-full max-w-sm md:max-w-md mx-4">
                                        <Card className="flex flex-col justify-between h-full bg-background p-8 rounded-2xl shadow-lg border">
                                            <Skeleton className="h-40 w-full" />
                                        </Card>
                                    </div>
                                ))
                            ) : duplicatedTestimonials.length > 0 ? (
                                duplicatedTestimonials.map((testimonial, index) => (
                                    <div key={`${testimonial.id}-${index}`} className="flex-shrink-0 w-full max-w-sm md:max-w-md mx-4">
                                        <Card className="flex flex-col h-full bg-background p-8 rounded-2xl shadow-lg border">
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex items-center text-left">
                                                    <Image
                                                        src={testimonial.avatar}
                                                        alt={testimonial.name}
                                                        width={56}
                                                        height={56}
                                                        className="w-14 h-14 rounded-full object-cover mr-4 border-2"
                                                    />
                                                    <div>
                                                        <p className="font-bold text-foreground">{testimonial.name}</p>
                                                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                                    </div>
                                                </div>
                                                <div className="hidden sm:block">
                                                    <StarRating rating={testimonial.rating} />
                                                </div>
                                            </div>
                                            <CardContent className="p-0 text-left flex-grow flex flex-col justify-center">
                                              <p className="text-muted-foreground text-base leading-relaxed">
                                                  "{testimonial.quote}"
                                              </p>
                                            </CardContent>
                                            <div className="block sm:hidden self-start mt-4">
                                              <StarRating rating={testimonial.rating} />
                                            </div>
                                        </Card>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-full text-center text-muted-foreground py-10">
                                    <p>No testimonials available yet. Check back soon!</p>
                                </div>
                            )}
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
};

export default TestimonialsSection;
