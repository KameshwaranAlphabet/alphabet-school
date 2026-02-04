"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from 'next/link';
import Script from "next/script";
import { useAuth, useUser } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { initiateEmailSignIn } from '@/firebase';


const formSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z.string().min(1, {
    message: 'Password is required.',
  }),
});


export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (!isUserLoading && user) {
      router.push('/admin');
    }
  }, [user, isUserLoading, router]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
        if (!auth) {
            setError('Authentication service is not available.');
            return;
        }
        await initiateEmailSignIn(auth, values.email, values.password);
    } catch (err: any) {
        setError(err.message || 'An unknown error occurred.');
    }
  }
  
  if (isUserLoading || (!isUserLoading && user)) {
    return (
      <div className="flex justify-center items-center h-screen bg-background">
        <div className="w-48 h-48">
          <DotLottieReact
            src="https://lottie.host/bff071f8-d82a-441e-b06a-f6d6c4faf253/laojHJOL5A.lottie"
            loop
            autoplay
          />
        </div>
      </div>
    );
  }

  return (
      <main className="relative flex min-h-screen flex-col items-center justify-center bg-white p-2 sm:p-4 overflow-hidden dark:bg-[#09090b]">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#ffffff20_1px,transparent_1px)]"></div>
          
        <div 
          className="group relative w-full max-w-md rounded-xl border-border bg-card text-card-foreground shadow-2xl shadow-black/10 transition-transform duration-300 ease-out hover:scale-[1.02]"
        >
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-primary/20 via-transparent to-primary/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          <Card className="w-full bg-transparent shadow-none relative">
            <CardHeader className="text-center">
                <Link href="/" className="mb-2 flex justify-center">
                    <Image 
                      src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20logo%20Light%20mode.png?alt=media&token=6ccaa056-9f98-4b3f-bbc5-06d2ab11a191" 
                      alt="aLphabet School Logo"
                      width={220}
                      height={55}
                      className="object-contain dark:hidden"
                      priority
                    />
                    <Image 
                      src="https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20Logo%20Dark%20Mode.png?alt=media&token=2e4a89ee-0de5-4b85-aef6-58e62294b536" 
                      alt="aLphabet School Logo"
                      width={220}
                      height={55}
                      className="object-contain hidden dark:block"
                      priority
                    />
                </Link>
                <CardTitle className="text-2xl">Welcome back</CardTitle>
                <CardDescription>Sign in to access your dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
                  {error && (
                      <Alert variant="destructive">
                        <AlertTitle>Authentication Failed</AlertTitle>
                        <AlertDescription>
                          {error}
                        </AlertDescription>
                      </Alert>
                    )}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl>
                              <Input 
                                  id="email" 
                                  type="email" 
                                  placeholder="user@alphabet.school"
                                  className="pl-10" 
                                  {...field}
                              />
                            </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <FormControl>
                                <Input 
                                    id="password" 
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    className="pl-10 pr-10" 
                                    {...field}
                                />
                            </FormControl>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                              {showPassword ? <EyeOff className="h-5 w-5 text-muted-foreground" /> : <Eye className="h-5 w-5 text-muted-foreground" />}
                            </button>
                        </div>
                         <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-center">
                      <Checkbox id="remember-me" />
                      <Label htmlFor="remember-me" className="ml-2 font-normal">Remember me</Label>
                  </div>
                  <div className="space-y-2">
                    <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Sign In
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
            <CardFooter className="flex-col text-center text-xs text-muted-foreground">
               <p>&copy; 2026 aLphabet internationaL schooL.</p>
               <p>Crafted with care - aLphabet IT Dept</p>
            </CardFooter>
          </Card>
        </div>
      </main>
  );
}
