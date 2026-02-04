"use client";

import { useState } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Menu, LogIn, ArrowRight, Phone } from "lucide-react";
import { menuData, type MenuItem } from "@/lib/menu-data";
import { slugify } from "@/lib/utils";
import { Separator } from "../ui/separator";
import Image from "next/image";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const logoSrc = "https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/aLphabet%20-%20Digital%20Kit%2FaLphabet%20logo%20Light%20mode.png?alt=media&token=6ccaa056-9f98-4b3f-bbc5-06d2ab11a191";


  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="xl:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm p-0 flex flex-col bg-card">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Mobile navigation menu</SheetDescription>
        
        <div className="p-4 border-b">
          <Link href="/" onClick={() => setOpen(false)}>
            <div className="relative w-32 h-10">
              <Image
                src={logoSrc}
                alt="aLphabet International School Logo"
                fill
                sizes="128px"
                className="object-contain"
              />
            </div>
          </Link>
        </div>
        
        <div className="p-4 flex flex-col gap-3 border-b">
            <Button asChild onClick={() => setOpen(false)} size="sm" className="glass-cta">
                <Link href="https://myschoolone.com/Web/Admission/ApplicationFormV2.php?iid=MzA=&ksjdkjsd=MQ==" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center">Apply Now <ArrowRight className="ml-2 h-4 w-4"/></Link>
            </Button>
            <Button asChild onClick={() => setOpen(false)} variant="outline" size="sm">
                <Link href="/contact-us" className="flex justify-center items-center">Contact Us <Phone className="ml-2 h-4 w-4"/></Link>
            </Button>
        </div>

        <div className="overflow-y-auto flex-grow">
            <div className="p-4">
              <Accordion type="multiple" className="w-full">
                {menuData.menu.map((item, index) => (
                  <MobileNavItem key={index} item={item} setOpen={setOpen} />
                ))}
              </Accordion>
            </div>

            <Separator />
            
            <div className="p-4">
                <p className="font-semibold mb-4">Quick Links</p>
                <div className="flex flex-col gap-3 text-sm">
                      <Link href="/getting-involved" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Getting Involved</Link>
                      <Link href="/come-work-with-us" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Come work with us</Link>
                      <Link href="/blogDetails" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Blog</Link>
                      <Link href="/university-and-beyond/alumni" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setOpen(false)}>Alumni</Link>
                      <Button variant="outline" asChild onClick={() => setOpen(false)}>
                        <Link href="https://myschoolone.com/alphabet" target="_blank" rel="noopener noreferrer">
                           LMS Login
                        </Link>
                      </Button>
                       <Button variant="outline" asChild onClick={() => setOpen(false)}>
                        <Link href="/login" className="text-primary flex justify-center items-center">
                          <LogIn className="mr-2 h-4 w-4" />
                          Admin Login
                        </Link>
                      </Button>
                </div>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

const MobileNavItem = ({ item, setOpen, basePath = [] }: { item: MenuItem; setOpen: (open: boolean) => void; basePath?: string[] }) => {
  const key = Object.keys(item)[0];
  const value = item[key];
  
  const hasCustomHref = typeof value === 'object' && value !== null && !Array.isArray(value) && 'href' in value;
  const href = hasCustomHref ? (value as any).href : `/${[...basePath, slugify(key)].join('/')}`;

  if (Array.isArray(value)) {
    return (
      <AccordionItem value={key}>
        <AccordionTrigger className="text-left justify-start gap-2 text-base font-medium text-black hover:no-underline">
          {key}
        </AccordionTrigger>
        <AccordionContent>
          <div className="pl-4 flex flex-col gap-1">
            {value.map((childItem, index) => (
              <MobileNavItem key={index} item={childItem} setOpen={setOpen} basePath={[...basePath, slugify(key)]} />
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  } else {
    return (
      <Link
        href={href as string}
        className="block py-3 text-left w-full border-b text-black"
        onClick={() => setOpen(false)}
      >
        {key}
      </Link>
    );
  }
};
