

"use client";

import Image from 'next/image';
import Link from 'next/link';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import placeholderImages from '@/lib/placeholder-images.json';
import { menuData, type MenuItem } from '@/lib/menu-data';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { slugify } from '@/lib/utils';
import React from 'react';

const SiteMapColumn = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-4">
        <h2 className="text-xl font-semibold text-primary border-b-2 border-primary/20 pb-2">
            {title}
        </h2>
        <ul className="space-y-3">
            {children}
        </ul>
    </div>
);

const SiteMapLink = ({ href, name }: { href: string, name: string }) => (
    <li>
        <Link href={href} className="text-muted-foreground hover:text-primary transition-colors flex items-center text-sm" target={href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer">
            <ChevronRight className="w-4 h-4 mr-1 flex-shrink-0" />
            <span>{name}</span>
        </Link>
    </li>
);

const renderMenuItem = (item: MenuItem, basePath: string = ''): React.ReactNode[] => {
    const key = Object.keys(item)[0];
    const value = item[key];
    const currentPath = `${basePath}/${slugify(key)}`;

    if (Array.isArray(value)) {
        return value.flatMap(child => renderMenuItem(child, currentPath));
    } else {
        const href = (value as any).href || currentPath;
        return [<SiteMapLink key={key} href={href} name={key} />];
    }
};


export default function SiteMapContent() {
    const { siteMapHero } = placeholderImages;
    const title = "Site Map";

    const columns: { title: string; links: React.ReactNode[] }[] = menuData.menu.map(item => {
        const key = Object.keys(item)[0];
        const value = item[key];
        const basePath = `/${slugify(key)}`;

        if(Array.isArray(value)) {
            return {
                title: key,
                links: value.flatMap(child => renderMenuItem(child, basePath))
            }
        }
        return { title: key, links: [] };
    });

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
                        src={siteMapHero.src}
                        alt={title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={siteMapHero.hint}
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
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
                        {columns.map((column, index) => (
                           <AnimateOnScroll key={index} delay={index * 100}>
                             <SiteMapColumn title={column.title}>
                                {column.links}
                             </SiteMapColumn>
                           </AnimateOnScroll>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
