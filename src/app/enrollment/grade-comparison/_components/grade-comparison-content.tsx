"use client";

import Image from 'next/image';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import placeholderImages from '@/lib/placeholder-images.json';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

const comparisonData = [
  { age: '1 - 2 years', alphabet: 'Mom and Me', k12: '-', uk: '-' },
  { age: '2 - 3 years', alphabet: 'Toddlers', k12: '-', uk: '-' },
  { age: '3 - 4 years', alphabet: 'Discoverers', k12: 'Nursery', uk: 'Nursery' },
  { age: '4 - 5 years', alphabet: 'Explorers', k12: 'Lower KG (LKG)', uk: 'Reception' },
  { age: '5 - 6 years', alphabet: 'Learners', k12: 'Upper KG (UKG)', uk: 'Year 1' },
  { age: '6 - 7 years', alphabet: 'PYP 1', k12: 'Grade 1', uk: 'Year 2' },
  { age: '7 - 8 years', alphabet: 'PYP 2', k12: 'Grade 2', uk: 'Year 3' },
  { age: '8 - 9 years', alphabet: 'PYP 3', k12: 'Grade 3', uk: 'Year 4' },
  { age: '9 - 10 years', alphabet: 'PYP 4', k12: 'Grade 4', uk: 'Year 5' },
  { age: '10 - 11 years', alphabet: 'PYP 5', k12: 'Grade 5', uk: 'Year 6' },
  { age: '11 - 12 years', alphabet: 'MYP 1', k12: 'Grade 6', uk: 'Year 7' },
  { age: '12 - 13 years', alphabet: 'MYP 2', k12: 'Grade 7', uk: 'Year 8' },
  { age: '13 - 14 years', alphabet: 'MYP 3', k12: 'Grade 8', uk: 'Year 9' },
  { age: '14 - 15 years', alphabet: 'MYP 4', k12: 'Grade 9', uk: 'Year 10' },
  { age: '15 - 16 years', alphabet: 'MYP 5', k12: 'Grade 10', uk: 'Year 11' },
  { age: '16 - 17 years', alphabet: 'DP 1', k12: 'Grade 11', uk: 'Year 12' },
  { age: '17 - 18 years', alphabet: 'DP 2', k12: 'Grade 12', uk: 'Year 13' },
];

export default function GradeComparisonContent() {
    const { gradeComparisonHero } = placeholderImages;
    const title = "Grade Comparison";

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
                  src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FEnrollment%2FGrade%20Comparison%20Header.jpg?alt=media&token=abb7fd4d-1b1a-450e-bd32-1c9bdd1c522b"}
                  alt={title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority
                  data-ai-hint={""}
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
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <AnimateOnScroll className="max-w-4xl mx-auto text-center mb-12">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        To help families navigate transitions, here is a clear grade-wise comparison across systems:
                    </p>
                </AnimateOnScroll>
                <AnimateOnScroll delay={200}>
                    <Card className="overflow-hidden shadow-lg border">
                        <div className="overflow-x-auto">
                            <Table className="min-w-full divide-y divide-border">
                                <TableHeader className="bg-muted">
                                    <TableRow>
                                        <TableHead className="px-6 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">Age</TableHead>
                                        <TableHead className="px-6 py-3 text-left text-xs font-bold text-primary tracking-wider">aLphabet internationaL schooL</TableHead>
                                        <TableHead className="px-6 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">Other K-12 Schools</TableHead>
                                        <TableHead className="px-6 py-3 text-left text-xs font-bold text-foreground uppercase tracking-wider">UK Curriculum</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody className="bg-card divide-y divide-border">
                                    {comparisonData.map((row, index) => (
                                        <TableRow key={index} className="hover:bg-muted/50 transition-colors">
                                            <TableCell className="px-6 py-4 whitespace-nowrap text-sm font-medium text-muted-foreground">{row.age}</TableCell>
                                            <TableCell className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary">{row.alphabet}</TableCell>
                                            <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{row.k12}</TableCell>
                                            <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{row.uk}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </Card>
                </AnimateOnScroll>
            </div>
          </div>
        </div>
    );
}
