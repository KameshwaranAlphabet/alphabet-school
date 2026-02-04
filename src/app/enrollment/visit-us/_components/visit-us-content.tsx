
"use client";

import React, { useState, useEffect } from 'react';
import Image from "next/image";
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User, Mail, Smartphone, GraduationCap, Calendar, Users, MessageSquare, MapPin, Building2, CheckCircle } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import placeholderImages from "@/lib/placeholder-images.json";
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';

const visitSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  mobile: z.string().min(10, { message: "Please enter a valid mobile number." }),
  campus: z.enum(["Palavakkam", "St. Mary's Road"], { required_error: "Please select a campus." }),
  grade: z.string().min(1, { message: "Please select a grade." }),
  date: z.string().refine((date) => new Date(date) > new Date(), { message: "Please select a future date." }),
  guests: z.coerce.number().int().min(1, { message: "Please enter at least 1 guest." }),
  message: z.string().optional(),
});

type VisitFormValues = z.infer<typeof visitSchema>;

const campuses = [
    {
        name: "Palavakkam",
        address: "No. 3, MGR Salai, Chennai-600041",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FVisit%20Us%2FPalavakkam%20Campus%20Image.webp?alt=media&token=2e6faf79-5025-4b1f-8e23-381391cd703e",
        imageHint: "modern school exterior",
        grades: [
            "Toddlers", "Discoverers", "Explorers", "Learners", 
            ...[...Array(12)].map((_, i) => `Grade ${i+1}`)
        ]
    },
    {
        name: "St. Mary's Road",
        address: "178, St. Mary's Road, Alwarpet, Chennai - 600018",
        image: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website%20Image%2FEnrollment%2FVisit%20Us%2FSt.Mary%20campus.webp?alt=media&token=cf753e83-ea38-49b2-8469-d256895eaf98",
        imageHint: "playful children classroom",
        grades: ["Mom&me", "Toddlers", "Discoverers", "Explorers", "Learners"]
    }
];

const BookingForm = ({ campus, onFormSubmit, defaultMessage }: { campus: string, onFormSubmit: (data: VisitFormValues) => void, defaultMessage?: string }) => {
    const [isPending, startTransition] = React.useTransition();
    const { toast } = useToast();

    const selectedCampusData = campuses.find(c => c.name === campus);

    const form = useForm<VisitFormValues>({
        resolver: zodResolver(visitSchema),
        defaultValues: {
            name: "",
            email: "",
            mobile: "",
            campus: campus as "Palavakkam" | "St. Mary's Road",
            grade: "",
            guests: 1,
            message: defaultMessage || "",
        },
    });
    
    React.useEffect(() => {
        form.setValue("campus", campus as "Palavakkam" | "St. Mary's Road");
        if(defaultMessage) {
            form.setValue("message", defaultMessage);
        }
    }, [campus, defaultMessage, form]);


    const onSubmit: SubmitHandler<VisitFormValues> = (data) => {
        startTransition(() => {
            try {
                onFormSubmit(data);
                toast({
                    title: "Tour Booked!",
                    description: "Thank you for scheduling a visit. We'll be in touch with a confirmation shortly.",
                });
                form.reset();
            } catch (error) {
                 toast({
                    variant: "destructive",
                    title: "Booking Failed",
                    description: "There was a problem booking your tour. Please try again.",
                });
            }
        });
    };
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
        >
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField control={form.control} name="name" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><User className="h-4 w-4"/>Full Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} disabled={isPending} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="email" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4"/>Email</FormLabel><FormControl><Input type="email" placeholder="your@email.com" {...field} disabled={isPending} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={form.control} name="mobile" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><Smartphone className="h-4 w-4"/>Mobile</FormLabel><FormControl><Input type="tel" placeholder="Your Mobile Number" {...field} disabled={isPending} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="grade" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-2 text-muted-foreground"><GraduationCap className="h-4 w-4"/>Grade</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value} disabled={isPending}>
                                <FormControl><SelectTrigger><SelectValue placeholder="Which grade are you looking for?" /></SelectTrigger></FormControl>
                                <SelectContent>
                                    {selectedCampusData?.grades.map(grade => (
                                        <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <div className="grid sm:grid-cols-2 gap-6">
                        <FormField control={form.control} name="date" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4"/>Preferred Date</FormLabel><FormControl><Input type="date" {...field} disabled={isPending} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="guests" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><Users className="h-4 w-4"/>No. of Visitors</FormLabel><FormControl><Input type="number" {...field} disabled={isPending} min="1" /></FormControl><FormMessage /></FormItem>)} />
                     </div>
                    <FormField control={form.control} name="message" render={({ field }) => (<FormItem><FormLabel className="flex items-center gap-2 text-muted-foreground"><MessageSquare className="h-4 w-4"/>Your Message</FormLabel><FormControl><Textarea placeholder="Anything specific you’d like to know? (Optional)" {...field} disabled={isPending} /></FormControl><FormMessage /></FormItem>)} />
                    <Button type="submit" size="lg" className="w-full" disabled={isPending}>
                        {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking Tour...</> : 'Confirm & Book Tour'}
                    </Button>
                </form>
            </Form>
        </motion.div>
    );
};

export default function VisitUsContent() {
    const { campusesHero } = placeholderImages;
    const [selectedCampus, setSelectedCampus] = useState<string | null>(null);
    const firestore = useFirestore();
    const searchParams = useSearchParams();
    const defaultMessage = searchParams.get('message') || undefined;

    const handleFormSubmit = (data: VisitFormValues) => {
        if (!firestore) return;
        const tourBookingsRef = collection(firestore, 'tourBookings');
        addDocumentNonBlocking(tourBookingsRef, { ...data, bookedAt: new Date().toISOString() });
        setSelectedCampus(null); // Reset selection after submission
    };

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
                      alt="Visit aLphabet School"
                      fill
                      sizes="100vw"
                      className="object-cover"
                      priority
                      data-ai-hint={campusesHero.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Visit Us
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>
          
            <div className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <AnimateOnScroll className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif italic text-primary mb-4">Experience aLphabet Firsthand</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            The best way to experience aLphabet is to see it for yourself. We invite you to visit our campuses, meet our dedicated teachers, and see the vibrant learning community your child could be a part of.
                        </p>
                    </AnimateOnScroll>
                    
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-semibold text-foreground">Step 1: Choose a Campus to Visit</h3>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 mb-16">
                            {campuses.map(campus => (
                                <motion.div 
                                    key={campus.name}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    onClick={() => setSelectedCampus(campus.name)}
                                    className="cursor-pointer"
                                >
                                    <div className={cn(
                                        "bg-card rounded-2xl shadow-lg border-4 overflow-hidden transition-all duration-300",
                                        selectedCampus === campus.name ? 'border-primary shadow-primary/20' : 'border-transparent hover:border-primary/50'
                                    )}>
                                        <div className="relative h-56">
                                            <Image src={campus.image} alt={campus.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" data-ai-hint={campus.imageHint} />
                                            {selectedCampus === campus.name && (
                                                <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full p-2">
                                                    <CheckCircle className="h-5 w-5" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6 text-center">
                                            <h4 className="text-xl font-bold text-primary flex items-center justify-center gap-2"><Building2 className="h-5 w-5"/>{campus.name}</h4>
                                            <p className="text-sm text-muted-foreground mt-1 flex items-center justify-center gap-2"><MapPin className="h-4 w-4"/>{campus.address}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <AnimatePresence>
                        {selectedCampus && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                className="overflow-hidden"
                            >
                                <div className="text-center mb-8">
                                    <h3 className="text-2xl font-semibold text-foreground">Step 2: Fill in Your Details</h3>
                                </div>
                                <div className="bg-card p-8 rounded-2xl shadow-lg border">
                                    <BookingForm campus={selectedCampus} onFormSubmit={handleFormSubmit} defaultMessage={defaultMessage} />
                                </div>
                            </motion.div>
                        )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
