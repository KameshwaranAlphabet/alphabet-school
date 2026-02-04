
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
import { Loader2 } from 'lucide-react';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useSearchParams } from 'next/navigation';

const formSchema = z.object({
  firstName: z.string().min(2, "First name is too short").max(50, "First name is too long"),
  lastName: z.string().min(2, "Last name is too short").max(50, "Last name is too long"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number").max(15, "Invalid phone number"),
  role: z.enum(["parent", "student", "alumni", "faculty", "other"], { required_error: "Please select a role." }),
  message: z.string().min(10, "Message is too short").max(1000, "Message is too long"),
});

type ContactFormValues = z.infer<typeof formSchema>;

export function ContactForm() {
    const { toast } = useToast();
    const [isPending, startTransition] = useTransition();
    const firestore = useFirestore();
    const searchParams = useSearchParams();
    const defaultMessage = searchParams.get('message') || "";

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            message: defaultMessage,
        },
    });

    useEffect(() => {
        if (defaultMessage) {
            form.setValue('message', defaultMessage);
        }
    }, [defaultMessage, form]);
    
    function onSubmit(values: z.infer<typeof formSchema>) {
        startTransition(async () => {
            try {
                const contactSubmissionsRef = collection(firestore, 'contactUs');
                addDocumentNonBlocking(contactSubmissionsRef, {
                    ...values,
                    submittedAt: new Date().toISOString(),
                });

                toast({
                    title: "Message Sent!",
                    description: "Thank you for reaching out. We'll get back to you shortly.",
                });
                form.reset();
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
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                        <Input placeholder="John" {...field} disabled={isPending} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                        <Input placeholder="Doe" {...field} disabled={isPending} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                        <Input type="email" placeholder="john.doe@example.com" {...field} disabled={isPending} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                        <Input type="tel" placeholder="+91 98765 43210" {...field} disabled={isPending} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>I am a...</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isPending}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="parent">Parent</SelectItem>
                        <SelectItem value="student">Prospective Student</SelectItem>
                        <SelectItem value="alumni">Alumni</SelectItem>
                        <SelectItem value="faculty">Prospective Faculty</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Your Message</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Tell us how we can help..."
                        className="min-h-[150px]"
                        {...field}
                        disabled={isPending}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isPending}>
                    {isPending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                        </>
                    ) : "Send Message"}
                </Button>
            </form>
        </Form>
    );
}
