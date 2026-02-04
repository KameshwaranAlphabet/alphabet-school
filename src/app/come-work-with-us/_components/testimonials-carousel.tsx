
"use client";

import React from 'react';
import { MessageSquare } from "lucide-react";
import AnimateOnScroll from '@/components/ui/animate-on-scroll';

// --- Testimonial Card ---
const TestimonialCard = ({ quote, name, role }: { quote: string, name: string, role: string }) => (
    <div className="bg-card p-8 rounded-xl border border-border h-full flex flex-col w-[90vw] md:w-[45vw] lg:w-[30vw] flex-shrink-0">
        <MessageSquare className="w-8 h-8 text-accent mb-4" />
        <p className="text-muted-foreground italic leading-relaxed flex-grow">"{quote}"</p>
        <div className="mt-4 pt-4 border-t border-border/50">
            <p className="font-bold text-primary">{name}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
        </div>
    </div>
);

export default function TestimonialsCarousel() {
    
    // --- Testimonial Data ---
    const testimonials = [
        { quote: "The collaborative spirit here is incredible. I feel supported by my peers and leadership every single day.", name: "Priya S.", role: "Lead Educator, PYP" },
        { quote: "aLphabet invests in our growth. The professional development opportunities have been invaluable for my career.", name: "Arjun M.", role: "Science Coordinator" },
        { quote: "Being part of a student's 'aha!' moment is the reason I love my job. This school gives me the freedom to create those moments.", name: "Anika V.", role: "Arts Facilitator" },
        { quote: "The sense of community extends beyond the classroom. It's a truly welcoming environment for staff and students alike.", name: "Rohan K.", role: "Admissions Officer"},
    ];

    return (
        <>
             <style jsx global>{`
                .testimonial-carousel {
                    overflow: hidden;
                    position: relative;
                    width: 100%;
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
                .testimonial-track {
                    display: flex;
                    width: calc(200% + ${testimonials.length * 2}rem); /* 200% for duplication, plus gap compensation */
                    animation: scroll 60s linear infinite;
                }
                .testimonial-carousel:hover .testimonial-track {
                    animation-play-state: paused;
                }
                @keyframes scroll {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
            `}</style>
            <div className="max-w-screen-2xl mx-auto px-0">
                <AnimateOnScroll className="text-center px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-primary">What Our Team Says</h2>
                    <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">Hear directly from the people who make our school a wonderful place to work.</p>
                </AnimateOnScroll>
                <AnimateOnScroll delay={200} className="mt-12">
                    <div className="testimonial-carousel">
                        <div className="testimonial-track">
                            {/* Render the list of testimonials twice for a seamless loop */}
                            {[...testimonials, ...testimonials].map((testimonial, index) => (
                                <div key={`${testimonial.name}-${index}`} className="px-4">
                                    <TestimonialCard 
                                        quote={testimonial.quote} 
                                        name={testimonial.name} 
                                        role={testimonial.role} 
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </AnimateOnScroll>
            </div>
        </>
    )
}
