
"use client";

import React, { useState } from 'react';
import Link from "next/link";
import { Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from '@/lib/utils';
import { useFirestore, addDocumentNonBlocking } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { collection } from 'firebase/firestore';

export const footerLinks = [
  {
    name: 'About aLphabet',
    children: [
      { name: 'Guiding Statements', href: '/about-alphabet/guiding-statements' },
      { name: 'Leadership', href: '/about-alphabet/leadership' },
      { name: 'Palavakkam Campus', href: '/about-alphabet/campuses/palavakkam' },
      { name: "St. Mary's Campus", href: '/about-alphabet/campuses/st-marys-road' },
      { name: 'Accreditation', href: '/about-alphabet/partnerships/accreditation' },
      { name: 'Affiliations', href: '/about-alphabet/partnerships/affiliations' },
    ],
  },
  {
    name: 'Pathways',
    children: [
      { name: 'Kindergarten', href: '/pathways/kindergarten' },
      { name: 'PYP', href: '/pathways/primary-years-programme-pyp' },
      { name: 'MYP', href: '/pathways/middle-years-programme-myp' },
      { name: 'DP', href: '/pathways/diploma-programme-dp' },
      { name: 'aLphabet Diploma', href: '/pathways/the-alphabet-diploma' },
      { name: 'Academic Guidance', href: '/pathways/learning-support/academic-guidance' },
    ],
  },
  {
    name: 'Enrollment',
    children: [
      { name: 'Visit Us', href: '/enrollment/visit-us' },
      { name: 'Apply Now', href: 'https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==' },
      { name: 'Grade Comparison', href: '/enrollment/grade-comparison' },
      { name: 'Families Relocating', href: '/enrollment/families-relocating' },
      { name: 'FAQs', href: '/enrollment/have-a-question' },
    ],
  },
  {
    name: 'The aLphabet Difference',
    children: [
      { name: 'Life Skills', href: '/the-alphabet-difference/life-skills' },
      { name: 'Wellbeing & Mental Health', href: '/the-alphabet-difference/wellbeing-and-mental-health' },
      { name: 'Innovation & Technology', href: '/the-alphabet-difference/innovation-and-technology' },
      { name: 'Student-led Performances', href: '/student-life/student-led-performance'},
      { name: 'Podcast', href: '/the-alphabet-difference/alphabet-initiatives/podcast'},
    ],
  },
  {
    name: 'Student Life',
    children: [
      { name: 'Student Leadership', href: '/student-life/student-union' },
      { name: 'Sports Day', href: '/student-life/sports-day' },
      { name: 'Annual Day', href: '/student-life/annual-day' },
      { name: 'Investiture Ceremony', href: '/student-life/investiture-ceremony' },
      { name: 'Graduation', href: '/student-life/graduation' },
      { name: 'Summer Camps', href: '/student-life/summer-camps' },
      { name: 'World Scholars Cup', href: '/student-life/world-scholars-cup' },
    ],
  },
  {
    name: 'University and Beyond',
    children: [
      { name: 'IB Results and University Placements', href: '/university-and-beyond/ib-results-and-university-placements' },
      { name: 'SAT Exam Centre', href: '/university-and-beyond/sat-exam-centre' },
      { name: 'Alumni', href: '/university-and-beyond/alumni' },
    ],
  },
   {
    name: 'Connect With Us',
    children: [
      { name: "Palavakkam", href: "/about-alphabet/campuses/palavakkam", icon: MapPin },
      { name: "St. Mary's Road", href: "/about-alphabet/campuses/st-marys-road", icon: MapPin },
      { name: "mail@alphabet.school", href: "mailto:mail@alphabet.school", icon: Mail },
    ],
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const firestore = useFirestore();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;

    setStatus("submitting");

    try {
      const subscriptionsRef = collection(firestore, 'subscriptions');
      addDocumentNonBlocking(subscriptionsRef, { 
        email: email,
        subscribedAt: new Date().toISOString()
      });
      
      setStatus("success");
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (error) {
      console.error("Error:", error);
      setStatus("error");
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Could not subscribe. Please try again later.",
      });
    }
  };
  
  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://www.facebook.com/aLphabet.Chennai/" },
    { name: "Twitter", icon: Twitter, href: "https://x.com/alphabetschool" },
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/alphabet.school/" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/alphabet-international-school/" },
    { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/channel/UCwyivjWX13OIbN35IFBpKuw" },
  ]

  const policies = [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Report an Issue', href: '/report-issue' },
      { label: 'Non-Discrimination Policy', href: '/non-discrimination-policy' },
      { label: 'Site Map', href: '/site-map' },
  ]

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-8 gap-y-12 mb-12">
          
          {footerLinks.map(item => (
              <div key={item.name} className="lg:col-span-1">
                <h3 className="font-headline text-sm font-semibold tracking-wider text-accent mb-4">{item.name}</h3>
                <ul className="space-y-1.5 text-sm leading-tight">
                  {item.children && item.children.slice(0, 8).map(childItem => {
                      const Icon = (childItem as any).icon;
                      return (
                      <li key={childItem.name}>
                        <Link href={childItem.href} className="flex items-start text-primary-foreground/80 hover:text-primary-foreground transition-colors" target={childItem.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
                        {Icon && <Icon className="w-4 h-4 mr-2 flex-shrink-0" />}
                           <span>{childItem.name}</span>
                        </Link>
                      </li>
                  )})}
                </ul>
              </div>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl mb-12 shadow-black/20">
            <div>
                <h3 className="text-lg font-headline font-semibold text-accent mb-1">Stay Updated</h3>
                <p className="text-sm text-primary-foreground/80">Subscribe to our newsletter for the latest news and updates.</p>
            </div>
            <form onSubmit={handleSubmit} className="flex w-full md:w-auto flex-col sm:flex-row gap-2">
                <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email Address"
                    className="w-full md:w-64 bg-black/20 border-white/20 text-white placeholder:text-white/60 focus:bg-black/30 focus:ring-accent"
                    disabled={status === "submitting"}
                />
                <Button
                    type="submit"
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                    disabled={status === "submitting"}
                >
                    {status === "submitting" ? <Loader2 className="animate-spin"/> : 'Subscribe'}
                </Button>
            </form>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8">
            <div className="flex justify-center gap-6 mb-6">
                {socialLinks.map(social => (
                    <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" aria-label={social.name}>
                        <social.icon className="w-5 h-5" />
                    </a>
                ))}
            </div>

            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/60 mb-6 text-center">
                {policies.map((item, idx, arr) => (
                  <React.Fragment key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-primary-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                    {idx !== arr.length - 1 && <span className="hidden sm:inline text-primary-foreground/20">|</span>}
                  </React.Fragment>
                ))}
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between text-xs text-primary-foreground/60 text-center md:text-left">
                <p className="mb-2 md:mb-0">
                    &copy; 2009-2026 aLphabet internationaL schooL. All rights reserved.
                </p>
                <p>
                    <a href="https://it.myalphabet.school" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                        Designed &amp; developed by <span className="font-semibold">aLphabet IT Dept</span>
                    </a>
                </p>
            </div>
        </div>
      </div>
    </footer>
  )
};

export {Footer};
