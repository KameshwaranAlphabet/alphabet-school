"use client";

import React, { Suspense } from 'react';
import HeroSection from "@/components/landing/hero-section";
import WelcomeSection from "@/components/landing/welcome-section";
import ProgramsSection from "@/components/landing/programs-section";
import CampusLifeSection from "@/components/landing/campus-life-section";
import AccreditationsSection from "@/components/landing/accreditations-section";
import TestimonialsSection from "@/components/landing/testimonials-section";
import BlogsSection from "@/components/landing/blogs-section";
import { Skeleton } from '@/components/ui/skeleton';
import StatsSection from '@/components/landing/stats-section';
import IbPowerSection from '@/components/landing/ib-power-section';

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-20">
        <Skeleton className="h-48 w-full" />
    </div>
);

interface BlogPost {
    id: number;
    title: string;
    date: string;
    author: string;
    image: string;
    excerpt: string;
    fullContent: string;
    slug: string;
}

interface HomePageContentProps {
    blogPosts: BlogPost[];
}

export default function HomePageContent({ blogPosts }: HomePageContentProps) {
  return (
    <div className="-mt-[96px]">
      <HeroSection />
      <div className="relative z-10 bg-background">
        <Suspense fallback={<LoadingFallback />}>
          <WelcomeSection />
          <IbPowerSection />
          <StatsSection />
          <ProgramsSection />
          <CampusLifeSection />
          <BlogsSection blogPosts={blogPosts} />
          <TestimonialsSection />
          <AccreditationsSection />
        </Suspense>
      </div>
    </div>
  );
}
