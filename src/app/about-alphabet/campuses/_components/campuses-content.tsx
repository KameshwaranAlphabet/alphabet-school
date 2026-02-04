"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { MapPin, Phone, Mail, Clock, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import placeholderImages from '@/lib/placeholder-images.json';
import { motion } from 'framer-motion';

const campusesData = [
    {
        id: 'palavakkam',
        name: 'Palavakkam Campus',
        tagline: 'The Heart of Holistic Education',
        address: 'No. 3, MGR Salai, Palavakkam, Chennai - 600041',
        phone: '+91 9383838777',
        email: 'mail@alphabet.school',
        hours: 'Mon-Fri: 8:00 AM - 4:00 PM (Admin Office)',
        description: (
          <>
            <p className="mb-4">
              Located at No. 3, MGR Salai, Palavakkam, Chennai – 600041, our Palavakkam Campus is a proud
              symbol of aLphabet International School’s commitment to building a global learning community.
            </p>
            <p className="mb-4">
              Spread across <strong>60,000 sq. ft.</strong> of built-up area, with <strong>25,000 sq. ft.</strong> for
              dedicated sports arenas and <strong>20,000 sq. ft.</strong> of open space, this campus hosts
              programs from Discoverers (Pre-KG) through Grade XII.
            </p>
            <p className="mb-4">
              We strive to empower students to take ownership of their learning — deciding what, why, and how
              they learn. The campus is designed to support this, featuring:
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-2">
              <li>Break-out spaces and learner-focused classrooms</li>
              <li>State-of-the-art Visual, Innovation, and Science Labs</li>
              <li>A comprehensive and ever-growing library</li>
              <li>Sports and performing arts facilities</li>
              <li>A safe, well-equipped playground</li>
            </ul>
            <p>
              To ensure student safety, our fleet of air-conditioned school buses is equipped with GPS tracking and
              onboard security cameras. Each vehicle is operated by trained personnel who understand and respond
              to children's needs.
            </p>
          </>
        ),
        coords: 'https://maps.google.com/maps?q=aLphabet%20International%20School%20Palavakkam',
        campusImages: [
         'https://picsum.photos/seed/palavakkam-1/800/500',
         'https://picsum.photos/seed/palavakkam-2/800/500',
         'https://picsum.photos/seed/palavakkam-3/800/500',
        ],
        imageHints: ['modern school exterior', 'students in science lab', 'library with students'],
        pageLink: '/about-alphabet/campuses/palavakkam',
    },
    {
        id: 'st-marys-road',
        name: "St. Mary's Road Campus",
        tagline: 'Where Imagination Takes Flight',
        address: "178, St. Mary's Road, Alwarpet, Chennai - 600018",
        phone: '+91 9383838777',
        email: 'mail@alphabet.school',
        hours: 'Mon-Fri: 9:00 AM - 3:00 PM (Admin Office)',
        description: (
          <>
            <p className="mb-4">
              The St. Mary’s Road campus is home to our youngest learners — from Mom & Me through the Learners program.
              Designed for discovery, this campus provides a safe, joyful, and stimulating environment where play drives learning.
            </p>
            <p className="mb-4">
              The building’s exterior showcases vibrant photographs of students exemplifying the ten IB learner profile attributes.
              At the rear of the building lies an inviting play zone designed for early childhood exploration.
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-2">
              <li>A white-sand toned sandpit and a splash pool with an advanced filtration system</li>
              <li>A colorful, cushioned play gym at ground level for movement</li>
              <li>A fresh grass-padded garden that invites creativity and movement</li>
              <li>A puzzle zone with tables and seating for collaborative learning and creative thinking</li>
            </ul>
            <p>
              Safety is central to our campus design. The entire facility is under constant surveillance with CCTV cameras and each classroom includes trained caregivers to ensure children are supported at all times.
            </p>
          </>
        ),
        coords: "https://maps.google.com/maps?q=178, St. Mary's Road, Alwarpet, Chennai - 600018",
        campusImages: [
         'https://picsum.photos/seed/stmarys-1/800/500',
         'https://picsum.photos/seed/stmarys-2/800/500',
         'https://picsum.photos/seed/stmarys-3/800/500',
        ],
        imageHints: ['children playing', 'colorful classroom', 'safe playground'],
        pageLink: '/about-alphabet/campuses/st-marys-road',
    },
];

const CampusCard = ({ campus, index, currentImageIndexes, changeImage, setCurrentImageIndexes }: any) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const isPalavakkam = campus.id === 'palavakkam';
    const borderColor = isPalavakkam ? 'border-primary' : 'border-accent';
    const textColor = isPalavakkam ? 'text-primary' : 'text-accent';
    const buttonBg = isPalavakkam ? 'bg-primary' : 'bg-accent';
    const buttonHoverBg = isPalavakkam ? 'hover:bg-primary/90' : 'hover:bg-accent/90';

    return (
        <div
            ref={ref}
            key={campus.id}
            className={`group grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-card p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 ease-in-out border-l-8 ${borderColor} ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
            <div className={!isPalavakkam ? 'lg:order-last' : ''}>
                <div className="flex items-center mb-3">
                    <GraduationCap size={32} className={`mr-3 ${textColor}`} />
                    <h2 className="text-3xl font-bold text-foreground">{campus.name}</h2>
                </div>
                <p className={`text-xl font-medium italic mb-5 ${textColor}`}>{campus.tagline}</p>
                
                <div className="text-base text-muted-foreground leading-relaxed prose prose-strong:font-semibold mb-8">
                    {campus.description}
                </div>

                <div className="bg-background/50 rounded-lg p-5 border">
                    <h4 className="text-lg font-semibold text-foreground mb-4">Contact & Visit</h4>
                    <ul className="space-y-3 text-muted-foreground">
                        {[
                            { icon: MapPin, text: campus.address },
                            { icon: Phone, text: campus.phone },
                            { icon: Mail, text: campus.email },
                            { icon: Clock, text: campus.hours }
                        ].map((item, i) => (
                            <li key={i} className="flex items-start">
                                <item.icon className="w-5 h-5 mr-3 mt-1 text-primary flex-shrink-0" />
                                <span>{item.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="mt-8">
                    <Link href={campus.coords} target="_blank" rel="noopener noreferrer"
                        className={`inline-block ${buttonBg} text-primary-foreground font-bold py-3 px-8 rounded-full shadow-md ${buttonHoverBg} hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-lg`}
                    >
                        Get Directions
                    </Link>
                </div>
            </div>

            <div className="w-full h-80 sm:h-96 rounded-xl shadow-md overflow-hidden relative">
                {campus.campusImages?.length > 0 ? (
                    <>
                        <Image
                            src={campus.campusImages[currentImageIndexes[campus.id]]}
                            alt={`${campus.name} view ${currentImageIndexes[campus.id] + 1}`}
                            fill
                            className="w-full h-full object-cover transition-transform duration-500 ease-in-out"
                            data-ai-hint={campus.imageHints[currentImageIndexes[campus.id]]}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>

                        {campus.campusImages.length > 1 && (
                            <>
                                <button onClick={() => changeImage(campus.id, -1)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-primary/70 text-white p-2 rounded-full z-10 hover:bg-primary transition-colors">
                                    <ChevronLeft size={24} />
                                </button>
                                <button onClick={() => changeImage(campus.id, 1)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary/70 text-white p-2 rounded-full z-10 hover:bg-primary transition-colors">
                                    <ChevronRight size={24} />
                                </button>
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                                    {campus.campusImages.map((_:any, dotIndex:number) => (
                                        <button
                                            key={dotIndex}
                                            onClick={() => setCurrentImageIndexes((prev:any) => ({ ...prev, [campus.id]: dotIndex }))}
                                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${dotIndex === currentImageIndexes[campus.id] ? 'bg-accent scale-125' : 'bg-white/60 hover:bg-white'}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full bg-muted text-muted-foreground">
                        No campus images available.
                    </div>
                )}
            </div>
        </div>
    );
};

const CampusesSection = () => {
    const [selectedCampus, setSelectedCampus] = useState('palavakkam');
    const [currentImageIndexes, setCurrentImageIndexes] = useState(
        campusesData.reduce((acc, campus) => ({ ...acc, [campus.id]: 0 }), {})
    );

    useEffect(() => {
        const intervals = campusesData.map(campus => {
            if (campus.campusImages?.length > 1) {
                return setInterval(() => {
                    setCurrentImageIndexes(prevIndexes => {
                        const newIndex = (prevIndexes[campus.id as keyof typeof prevIndexes] + 1) % campus.campusImages.length;
                        return { ...prevIndexes, [campus.id]: newIndex };
                    });
                }, 5000);
            }
            return null;
        });
        return () => intervals.forEach(interval => interval && clearInterval(interval));
    }, []);

    const changeImage = (campusId:string, direction:number) => {
        setCurrentImageIndexes((prev:any) => {
            const campus = campusesData.find(c => c.id === campusId);
            if(!campus) return prev;
            const newIndex = (prev[campusId] + direction + campus.campusImages.length) % campus.campusImages.length;
            return { ...prev, [campusId]: newIndex };
        });
    };

    const filteredCampuses = campusesData.filter(campus => campus.id === selectedCampus);

    return (
        <div className="bg-background text-foreground font-body">
            <section className="py-16 sm:py-24">
                <div className="container mx-auto px-6">
                  <div className="flex justify-center px-4 mb-16">
                    <div className="relative flex w-full max-w-sm sm:max-w-md items-center rounded-full bg-muted p-1.5 shadow-inner transition-all duration-300">
                      <div
                        className={`absolute top-0 left-0 h-full w-1/2 rounded-full bg-primary shadow-md transition-transform duration-300 ease-in-out
                        ${selectedCampus === 'st-marys-road' ? 'translate-x-full' : 'translate-x-0'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setSelectedCampus('palavakkam')}
                        className={`relative z-10 w-1/2 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold rounded-full focus:outline-none transition-all duration-300
                        ${selectedCampus === 'palavakkam' ? 'text-primary-foreground' : 'text-foreground/70 hover:bg-muted/50'}`}
                      >
                        Palavakkam Campus
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedCampus('st-marys-road')}
                        className={`relative z-10 w-1/2 py-2 sm:py-3 text-xs sm:text-sm md:text-base font-semibold rounded-full focus:outline-none transition-all duration-300
                        ${selectedCampus === 'st-marys-road' ? 'text-primary-foreground' : 'text-foreground/70 hover:bg-muted/50'}`}
                      >
                        St Mary’s Campus
                      </button> 
                    </div>
                  </div>

                    <div className="space-y-20"> 
                        {filteredCampuses.map((campus, index) => (
                            <CampusCard
                                key={campus.id}
                                campus={campus}
                                index={index}
                                currentImageIndexes={currentImageIndexes}
                                changeImage={changeImage}
                                setCurrentImageIndexes={setCurrentImageIndexes}
                            />
                        ))}
                    </div>
                </div>
            </section>
            
            <section className="bg-primary py-20 text-center text-primary-foreground relative">
              <div className="container mx-auto px-6">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Ready to Discover Your Campus?
                </h2>
                <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                  We invite you to experience our vibrant learning environments firsthand.
                </p>
                <Link href="/enrollment/visit-us"
                  className="glass-cta inline-block font-bold py-3 px-8 rounded-full shadow-lg text-xl transform hover:scale-105 transition-all duration-300"
                >
                  Schedule a Visit
                </Link>
              </div>
            </section>
        </div>
    );
};

export default function CampusesContent() {
    const { campusesHero } = placeholderImages;
    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={campusesHero.src}
                        alt="Our Campuses"
                        fill
                        className="object-cover"
                        priority
                        data-ai-hint={campusesHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                     <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Our Inspiring Campuses
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>
             <div className="relative z-10 bg-background">
                <CampusesSection />
            </div>
        </div>
    );
}
