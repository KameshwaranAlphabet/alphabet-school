"use client";

import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const seniorLeadership = [
    {
        name: 'Kavita Saraf',
        title: 'Founder & Head of School',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FKavita%20mam%20(1)%20(1).jpg?alt=media&token=ea6c793e-0b89-4b28-aeed-8ccd6863aafd',
        imageHint: 'portrait Kavita Saraf',
        bio: 'With over three decades of experience in education, Kavita Saraf founded aLphabet with the vision of creating a learning environment where every child\'s potential is nurtured. Her philosophy is rooted in the belief that education should be holistic, rigorous, and compassionate.'
    },
    {
        name: 'Suyash Saraf',
        title: 'Chief Financial Officer / HR',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FSuyash%20Sir%20(1).png?alt=media&token=1ea27988-01c7-4dbe-9f83-d6ba4cd27198',
        imageHint: 'portrait of a man',
        bio: 'Suyash Saraf oversees the financial health and human resources of the school, ensuring a stable and supportive environment for both staff and students. His strategic planning is key to our sustainable growth.'
    },
    {
        name: 'Stuti Saraf',
        title: 'COO/ Director of Enrollment & Community Relations',
        imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FStuthi%20mam%20(1).png?alt=media&token=19754836-42d0-4e6c-91a9-079cec8111dc',
        imageHint: 'portrait woman',
        bio: 'Stuti Saraf is the welcoming face of aLphabet, guiding new families through their journey to join our community. She is dedicated to fostering strong relationships between the school and our families.'
    }
];

const academicHeads = [
    { name: 'Savitha Sethuraman', title: 'DP Coordinator & Assistant MYP Coordinator', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FSavitha%20mam%20(1).png?alt=media&token=045fcbb7-45d0-42bb-8de1-51de7220a152', imageHint: 'portrait woman' },
    { name: 'Rekha Nathan', title: 'PYP Coordinator', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FRekha%20mam%20(1).png?alt=media&token=c034ac5a-3869-4410-ad72-53b19cc2b042', imageHint: 'portrait woman' },
    { name: 'Manjula Vaidyanathan', title: 'Assistant DP Coordinator', imageUrl: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FManjula%20Ma'am%20(1).png?alt=media&token=bbf92f3b-6635-459d-8c08-03ac1e58b081", imageHint: 'portrait woman' },
    { name: 'Sumita Gupta', title: 'Assistant PYP Coordinator', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FSumi%20Mam%20(1).png?alt=media&token=91e33a4f-b28d-4162-b845-335bfa6bc1f4', imageHint: 'portrait person' },
];

const peterVinoj = { name: 'Peter Vinoj', title: 'Continuum Coordinator & MYP Coordinator', imageUrl: 'https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FOur%20Leadership%2FPeter%20sir%20(1).png?alt=media&token=001575a2-7bb2-49dc-93e8-c104a3287502', imageHint: 'portrait man' };

export default function LeadershipContent() {
    const heroImage = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FAbout%20Alphabet%2FOur%20Leadership%20Header.jpg?alt=media&token=8da7c5c8-bf81-42d7-a9a3-8ab41a358d35";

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
                        src={heroImage}
                        alt="Our Leadership"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint="abstract geometric leadership"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Our Leadership
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">

                    {/* Senior Leadership Team */}
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Senior Leadership Team</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">The visionaries steering our school's mission.</p>
                        </AnimateOnScroll>

                        <div className="space-y-20">
                           {seniorLeadership.map((leader, index) => (
                                <AnimateOnScroll key={leader.name} delay={index * 150}>
                                    <div className={cn(
                                        "grid md:grid-cols-3 gap-8 md:gap-12 items-center",
                                    )}>
                                        <div className={cn(
                                            "md:col-span-1 relative h-64 md:h-80 w-full max-w-xs mx-auto",
                                            index % 2 !== 0 ? "md:order-last" : ""
                                        )}>
                                            <div className="relative w-full h-full group">
                                                 <motion.div 
                                                    whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? -1 : 1 }}
                                                    className="absolute inset-4 bg-primary/10 rounded-3xl"
                                                ></motion.div>
                                                <Image 
                                                    src={leader.imageUrl}
                                                    alt={leader.name}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, 33vw"
                                                    className="object-cover object-top rounded-3xl shadow-lg p-2 bg-card"
                                                    data-ai-hint={leader.imageHint}
                                                />
                                            </div>
                                        </div>
                                        <div className={cn("md:col-span-2 text-center md:text-left", index % 2 !== 0 ? "md:text-right" : "")}>
                                            <h3 className="text-3xl font-bold text-foreground">{leader.name}</h3>
                                            <p className="text-lg font-semibold text-primary mb-4">{leader.title}</p>
                                            <p className="text-muted-foreground leading-relaxed text-base">{leader.bio}</p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                    </section>

                    {/* Academic & Administrative Heads */}
                    <section>
                        <AnimateOnScroll className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Academic &amp; Administrative Heads</h2>
                            <p className="text-lg text-muted-foreground mt-3 max-w-2xl mx-auto">The dedicated individuals leading our day-to-day excellence.</p>
                        </AnimateOnScroll>
                        
                        <div className="flex justify-center mb-12">
                             <AnimateOnScroll>
                                   <div className="text-center group">
                                       <div className="relative w-40 h-40 mx-auto mb-4">
                                           <Image
                                               src={peterVinoj.imageUrl}
                                               alt={peterVinoj.name}
                                               width={160}
                                               height={160}
                                               className="rounded-full object-cover shadow-lg border-4 border-transparent group-hover:border-primary transition-all duration-300"
                                               data-ai-hint={peterVinoj.imageHint}
                                           />
                                       </div>
                                       <h4 className="font-semibold text-foreground">{peterVinoj.name}</h4>
                                       <p className="text-sm text-muted-foreground">{peterVinoj.title}</p>
                                   </div>
                               </AnimateOnScroll>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                           {academicHeads.map((head, index) => (
                               <AnimateOnScroll key={index} delay={index * 100}>
                                   <div className="text-center group">
                                       <div className="relative w-40 h-40 mx-auto mb-4">
                                           <Image
                                               src={head.imageUrl}
                                               alt={head.name}
                                               width={160}
                                               height={160}
                                               className="rounded-full object-cover shadow-lg border-4 border-transparent group-hover:border-primary transition-all duration-300"
                                               data-ai-hint={head.imageHint}
                                           />
                                       </div>
                                       <h4 className="font-semibold text-foreground">{head.name}</h4>
                                       <p className="text-sm text-muted-foreground">{head.title}</p>
                                   </div>
                               </AnimateOnScroll>
                           ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
