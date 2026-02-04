

"use client";

import React, { useState, useTransition, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Bug, FileWarning, Link2Off, Type, User, Mail } from 'lucide-react';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import Image from 'next/image';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const formSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Invalid email address").optional().or(z.literal('')),
  pageUrl: z.string().url("Please enter a valid page URL"),
  category: z.enum(["typo", "broken-link", "functional-error", "other"], { required_error: "Please select a category." }),
  description: z.string().min(10, "Description is too short").max(2000, "Description is too long"),
});

type ReportIssueFormValues = z.infer<typeof formSchema>;

const ReportIssueForm = () => {
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const firestore = useFirestore();
    const pathname = usePathname();

    const form = useForm<ReportIssueFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            pageUrl: "",
            description: "",
        },
    });

    useEffect(() => {
        // Set the current page URL when the component mounts on the client
        form.setValue('pageUrl', window.location.href);
    }, [form, pathname]);

    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            try {
                const reportedIssuesRef = collection(firestore, 'reportedIssues');
                addDocumentNonBlocking(reportedIssuesRef, {
                    ...values,
                    submittedAt: new Date().toISOString(),
                });

                toast({
                    title: "Issue Reported!",
                    description: "Thank you for your feedback. Our team will look into it.",
                });
                form.reset();
                form.setValue('pageUrl', window.location.href);
            } catch (error: any) {
                 toast({
                    variant: "destructive",
                    title: "Uh oh! Something went wrong.",
                    description: error.message || "There was a problem with your submission.",
                });
            }
        });
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center"><User className="mr-2 h-4 w-4"/>Your Name (Optional)</FormLabel>
                            <FormControl><Input placeholder="John Doe" {...field} disabled={isPending} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center"><Mail className="mr-2 h-4 w-4"/>Your Email (Optional)</FormLabel>
                            <FormControl><Input type="email" placeholder="john.doe@example.com" {...field} disabled={isPending} /></FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
                 <FormField control={form.control} name="pageUrl" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center"><Link2Off className="mr-2 h-4 w-4"/>Page with Issue</FormLabel>
                        <FormControl><Input placeholder="https://alphabet.school/..." {...field} disabled={isPending} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center"><FileWarning className="mr-2 h-4 w-4"/>Issue Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="typo"><Type className="mr-2 h-4 w-4"/>Typo / Content Error</SelectItem>
                                <SelectItem value="broken-link"><Link2Off className="mr-2 h-4 w-4"/>Broken Link or Image</SelectItem>
                                <SelectItem value="functional-error"><Bug className="mr-2 h-4 w-4"/>Button / Feature Not Working</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="description" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Description of Issue</FormLabel>
                        <FormControl><Textarea placeholder="Please describe the issue in detail..." className="min-h-[150px]" {...field} disabled={isPending} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isPending}>
                    {isPending ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting...</>) : "Submit Report"}
                </Button>
            </form>
        </Form>
    );
}

export default function ReportIssueContent() {
    const title = "Report an Issue";
    const heroImage = { src: "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Website-Static-Images%2FReport%20Issue.jpg?alt=media&token=4b76446e-07bb-4a95-a185-fed48da8a15e", hint: "person pointing at screen" };
    
    return (
         <div className="bg-background text-foreground -mt-[96px]">
            {/* Hero Section */}
            <section className="relative h-[75vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src={heroImage.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={heroImage.hint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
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
                  <div className="max-w-3xl mx-auto">
                      <AnimateOnScroll>
                          <div className="bg-card p-8 rounded-xl shadow-lg border">
                             <h2 className="text-2xl font-bold text-primary mb-2 text-center">Spotted a Bug?</h2>
                             <p className="text-muted-foreground mb-8 text-center">Your feedback helps us improve. Please use this form to report any technical issues or errors you've found on our website.</p>
                             <ReportIssueForm />
                          </div>
                      </AnimateOnScroll>
                  </div>
              </div>
            </div>
        </div>
    );
}
