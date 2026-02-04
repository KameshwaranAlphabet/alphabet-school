

"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Search, PenTool, Users, Clapperboard, PlayCircle, Rss, X, Youtube } from 'lucide-react';
import placeholderImages from '@/lib/placeholder-images.json';
import React, { useState } from 'react';
import Link from 'next/link';


const skills = [
    { icon: Search, title: "Researching" },
    { icon: PenTool, title: "Scripting" },
    { icon: Mic, title: "Interviewing & Recording" },
    { icon: Users, title: "Collaborating" },
    { icon: Clapperboard, title: "Producing" },
];

const featuredEpisodes = [
    {
        title: "Voices of AIS Podcast : Episode 1: Reminiscing School Life with Swayam",
        description: "Join our first episode with Swayam, a pioneering graduate, as he reflects on his journey of leadership and growth at aLphabet before heading to Penn State University.",
        image: "https://i.ytimg.com/vi/twyOstjrlAU/hqdefault.jpg",
        imageHint: "student portrait podcast",
        videoId: 'twyOstjrlAU',
    },
    {
        title: "Voices of AIS : Episode 2 : Conversing with UNHCR Head of Field Office at aisMUN",
        description: "We sit down with Mr. Valan Michael, UNHCR Head of Field Office, to explore his inspiring journey in refugee protection, emergency response, and humanitarian leadership.",
        image: "https://i.ytimg.com/vi/3gExKpxBBVI/hqdefault.jpg",
        imageHint: "humanitarian leadership podcast",
        videoId: '3gExKpxBBVI',
    },
];

export default function PodcastContent() {
    const { podcastHero } = placeholderImages;
    const title = "Podcast: Voices of ais";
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
                        src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FThe%20aLphabet%20Difference%2FPodcast%20(2).jpg?alt=media&token=374c2a9d-fe2f-40f3-ad3f-3565fbcf04f5"
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={podcastHero.hint}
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

                    <AnimateOnScroll>
                        <section className="max-w-4xl mx-auto text-center">
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                aLphabet’s podcast ‘Voices of ais’ gives students a platform to share their voices, tell their stories, and spark meaningful conversations about the ideas and issues that matter most to them. From researching and scripting to interviewing, recording and producing, learners harness technology to turn their perspectives into content that informs, inspires, and ignites dialogue across the school community. Every episode is more than a story—it’s a space where students speak boldly, innovate fearlessly, break stereotypes and lead with their voices, using their narratives to drive change and shape the world around them.
                            </p>
                        </section>
                    </AnimateOnScroll>

                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">From Idea to Episode</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
                                Our students are involved in every step of the production process, developing valuable real-world skills.
                            </p>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                            {skills.map((skill, index) => (
                                <AnimateOnScroll key={index} delay={index * 100}>
                                    <Card className="bg-card p-6 rounded-xl shadow-md text-center flex flex-col items-center justify-center gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
                                        <div className="bg-primary/10 p-4 rounded-full">
                                            <skill.icon className="h-8 w-8 text-primary" />
                                        </div>
                                        <h3 className="font-semibold text-foreground text-sm">{skill.title}</h3>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <section>
                        <AnimateOnScroll className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Featured Episodes</h2>
                        </AnimateOnScroll>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            {featuredEpisodes.map((episode, index) => (
                                <AnimateOnScroll key={index} delay={index * 150}>
                                    <Card 
                                        className={`overflow-hidden shadow-lg h-full flex flex-col group ${episode.videoId ? 'cursor-pointer' : 'cursor-default'}`}
                                        onClick={() => episode.videoId && setSelectedVideo(episode.videoId)}
                                    >
                                        <div className="relative h-56 w-full">
                                            <Image 
                                                src={episode.image} 
                                                alt={episode.title} 
                                                fill 
                                                sizes="(max-width: 768px) 100vw, 33vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                data-ai-hint={episode.imageHint}
                                            />
                                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                                {episode.videoId ? (
                                                    <PlayCircle className="w-16 h-16 text-white/70 transition-all duration-300 group-hover:text-white group-hover:scale-110" />
                                                ) : (
                                                    <div className="bg-background/80 text-foreground text-sm font-semibold px-3 py-1 rounded-full">Coming Soon</div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-6 flex flex-col flex-grow">
                                            <h3 className="font-bold text-lg text-primary mb-2 line-clamp-2">{episode.title}</h3>
                                            <p className="text-sm text-muted-foreground flex-grow line-clamp-3">{episode.description}</p>
                                        </div>
                                    </Card>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>
                    
                    <AnimateOnScroll>
                         <div className="bg-primary/5 p-8 md:p-12 rounded-2xl border-2 border-dashed border-primary/20 text-center">
                            <h3 className="text-2xl font-bold text-primary">Listen & Subscribe</h3>
                            <p className="mt-2 text-muted-foreground max-w-xl mx-auto mb-6">
                                Follow 'Voices of ais' on your favorite podcast platform and join the conversation.
                            </p>
                            <Button asChild size="lg" className="glass-cta">
                                <Link href="https://www.youtube.com/@aLphabet.school" target="_blank" rel="noopener noreferrer">
                                    <Youtube className="mr-2 h-5 w-5" />
                                    Watch on YouTube
                                </Link>
                            </Button>
                        </div>
                    </AnimateOnScroll>

                </div>
            </div>
            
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
