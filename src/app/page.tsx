
import React from 'react';
import HomePageContent from './_components/home-page-content';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best IB School in Chennai | aLphabet International School',
  description: 'Discover aLphabet International School, a top-ranked IB world school in Chennai. Offering the full IB continuum (PYP, MYP, DP), we provide a world-class education focused on inquiry, compassion, and global-mindedness. Enroll now.',
  openGraph: {
    title: 'Best IB School in Chennai | aLphabet International School',
    description: 'Explore a learning community that nurtures curiosity, creativity, and global citizenship in the heart of Chennai.',
    url: 'https://myalphabet.school/',
    type: 'website'
  },
};

export interface BlogPost {
    id: number;
    title: string;
    date: string;
    author: string;
    image: string;
    excerpt: string;
    fullContent: string;
    slug: string;
}

// This page no longer needs to fetch data, as the child component will fetch from Firestore.
// We pass an empty array to satisfy the prop type.
export default async function Home() {
  const blogPosts: BlogPost[] = [];
  return <HomePageContent blogPosts={blogPosts} />;
}
