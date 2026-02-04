"use client";

import { useState, useEffect } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { X, ArrowRight, Twitter, Linkedin, Globe, Instagram, Youtube } from "lucide-react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion } from 'framer-motion';

export default function AdmissionPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // This effect runs only on the client side
    const hasSeenPopup = sessionStorage.getItem("admissionPopupSeen");
    if (!hasSeenPopup) {
        const timer = setTimeout(() => {
            setIsOpen(true);
            sessionStorage.setItem("admissionPopupSeen", "true");
        }, 3000); // 3 second delay

        return () => clearTimeout(timer);
    }
  }, []);
  
  const handleClose = () => {
    setIsOpen(false);
  };

  const logoSrc = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20logo%20Light%20mode.png?alt=media&token=6ccaa056-9f98-4b3f-bbc5-06d2ab11a191";

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogContent className="max-w-xs md:max-w-lg w-full p-0 overflow-hidden border-0 shadow-2xl flex flex-col md:flex-row">
        
        <AlertDialogTitle className="sr-only">Admissions Open</AlertDialogTitle>
        <AlertDialogDescription className="sr-only">
            Admissions for the 2026-2027 academic year are now open. Apply now to join aLphabet International School.
        </AlertDialogDescription>
        
        {/* Left Side - Animation */}
        <div className="relative w-full md:w-1/2 h-48 md:h-auto order-1 md:order-1 flex items-center justify-center p-4 bg-primary">
             <div className="relative w-full h-full">
                <div className="absolute inset-0 flex items-center justify-center pb-8 sm:pb-12">
                    <DotLottieReact
                      src="https://lottie.host/dd8b7d15-cd4f-4267-909a-afa58421c048/69cjX3s2So.lottie"
                      loop
                      autoplay
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                </div>
                <div className="absolute bottom-2 left-2 text-white">
                    <h2 className="text-5xl font-black leading-none tracking-tighter">ENROL</h2>
                    <h2 className="text-5xl font-black leading-none tracking-tighter -mt-2">NOW</h2>
                </div>
             </div>
        </div>

        {/* Right Side - Content */}
        <div className="flex flex-col justify-center p-6 order-2 md:order-2 text-center md:text-left w-full md:w-1/2 bg-card">
            <div className="relative w-28 h-8 mb-3 mx-auto md:mx-0">
                <Image src={logoSrc} alt="aLphabet School Logo" fill sizes="112px" className="object-contain" />
            </div>
            
            <h3 className="text-3xl font-extrabold text-primary leading-tight tracking-tighter">
                Admissions <br />Now Open!
            </h3>

            <p className="text-sm font-semibold text-muted-foreground mt-1">For the 2026-2027 Academic Year</p>

            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <Button asChild size="default" className="mt-4 mx-auto md:mx-0 w-fit bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-sm shadow-lg animate-pulse" onClick={() => setIsOpen(false)}>
                    <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer">
                        Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </motion.div>
            
            <div className="mt-6 border-t pt-3 flex items-center justify-center md:justify-start gap-4">
                <a href="https://x.com/alphabetschool" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Twitter className="w-4 h-4"/></a>
                <a href="https://linkedin.com/company/alphabet-international-school/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Linkedin className="w-4 h-4"/></a>
                <a href="https://www.instagram.com/alphabet.school/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Instagram className="w-4 h-4"/></a>
                <a href="https://www.youtube.com/channel/UCwyivjWX13OIbN35IFBpKuw" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Youtube className="w-4 h-4"/></a>
                <a href="https://alphabet.school" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Globe className="w-4 h-4"/></a>
            </div>

        </div>

        <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="absolute top-2 right-2 rounded-full h-7 w-7 bg-black/30 hover:bg-black/50 text-white z-20"
            aria-label="Close"
        >
            <X className="h-4 w-4" />
        </Button>
      </AlertDialogContent>
    </AlertDialog>
  );
}
