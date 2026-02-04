"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Camera, Mail, PlayCircle, Quote, Video, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import placeholderImages from '@/lib/placeholder-images.json';

const videoSpotlights = [
  {
    name: 'From Classrooms to Confidence | Ansh Agarwal on His School Journey',
    study: 'Ansh Agarwal, Class of 2025',
    thumbnail: 'https://i.ytimg.com/vi/uKJr9bmRsQM/hqdefault.jpg',
    thumbnailHint: 'alumni story podcast',
    videoId: 'uKJr9bmRsQM'
  },
  {
    name: 'Roots of Success | Vel Rajan Reflects on His School Life',
    study: 'Vel Rajan, Class of 2025',
    thumbnail: 'https://i.ytimg.com/vi/nGDo2BiWGGU/hqdefault.jpg',
    thumbnailHint: 'alumni interview',
    videoId: 'nGDo2BiWGGU'
  },
  {
    name: 'Memories That Shaped Me | Darsh Kothari on His School Experience',
    study: 'Darsh Kothari, Class of 2025',
    thumbnail: 'https://i.ytimg.com/vi/KmajwN_LmEw/hqdefault.jpg',
    thumbnailHint: 'alumni journey',
    videoId: 'KmajwN_LmEw'
  }
];

export default function AlumniContent() {
    const title = "Alumni";
    const { alumniHero } = placeholderImages;
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAlumni%20(1).jpg?alt=media&token=5f0530e2-706a-46e0-a1fd-c1dd73031896"}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"graduates"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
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

                    {/* Introduction Section */}
                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <h2 className="text-2xl md:text-3xl font-serif italic text-primary mb-6">
                                Our Graduates, Our Pride
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                The journey with aLphabet doesn't end at graduation. Our alumni are thinkers, innovators, and leaders making their mark on the world. Here, we celebrate their stories and the lasting impact of their education.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    {/* Video Spotlights */}
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Alumni Spotlights</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                Hear from our alumni as they share their journeys and reflect on their time at aLphabet.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {videoSpotlights.map((video, index) => (
                                <AnimateOnScroll key={index} delay={index * 150}>
                                    <div
                                        className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-lg"
                                        onClick={() => setSelectedVideo(video.videoId)}
                                    >
                                        <Image
                                            src={video.thumbnail}
                                            alt={video.name}
                                            width={800}
                                            height={450}
                                            className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                                            data-ai-hint={video.thumbnailHint}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <PlayCircle className="w-16 h-16 text-white/80 transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                                        </div>
                                        <div className="absolute bottom-0 left-0 p-4 text-white">
                                            <h4 className="font-bold line-clamp-2">{video.name}</h4>
                                            <p className="text-sm text-white/90">{video.study}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    {/* Stay Connected CTA */}
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <h3 className="text-2xl font-bold text-primary">Are You an Alumnus?</h3>
                            <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                                We'd love to hear your story! Reconnect with the aLphabet community and share your journey with us.
                            </p>
                            <Button asChild size="lg" className="glass-cta">
                               <Link href="/contact-us">
                                <Mail className="mr-2 h-5 w-5" />
                                Get in Touch
                               </Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </div>
            </div>
            
            {/* Video Lightbox */}
            <AnimatePresence>
                {selectedVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
                        onClick={() => setSelectedVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 50 }}
                            className="relative aspect-video w-full max-w-4xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <iframe
                                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full rounded-lg"
                            ></iframe>
                              <button
                                onClick={() => setSelectedVideo(null)}
                                className="absolute -top-3 -right-3 bg-white text-black rounded-full p-1.5 shadow-lg hover:bg-gray-200 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
