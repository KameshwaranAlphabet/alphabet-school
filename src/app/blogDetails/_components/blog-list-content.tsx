"use client";

import React, { useState, useMemo } from 'react';
import { User, Tag, Loader2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import placeholderImages from '@/lib/placeholder-images.json';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { motion } from 'framer-motion';

interface NewsArticle {
    id: string;
    title: string;
    publishedAt: string;
    author?: string;
    imageUrl: string;
    excerpt: string;
    category: string;
}

export default function BlogListContent() {
    const firestore = useFirestore();
    const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');

    const blogPostsQuery = useMemoFirebase(
      () => (firestore ? query(collection(firestore, 'newsArticles'), orderBy('publishedAt', 'desc')) : null),
      [firestore]
    );
    
    const { data: newsArticles, isLoading } = useCollection<NewsArticle>(blogPostsQuery);

    const categories = useMemo(() => {
        if (!newsArticles) return [];
        const allCategories = newsArticles.map(post => post.category).filter(Boolean);
        return [...new Set(allCategories)];
    }, [newsArticles]);
    
    const filteredPosts = useMemo(() => {
        if (!newsArticles) return [];
        if (selectedCategory === 'all') {
            return newsArticles;
        }
        return newsArticles.filter(post => post.category === selectedCategory);
    }, [selectedCategory, newsArticles]);

    const { blogHero } = placeholderImages;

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
                        src={"https://firebasestorage.googleapis.com/v0/b/studio-3412478480-3cfa7.firebasestorage.app/o/Header%20Images%2FLatest%20Blogs%20(1).jpg?alt=media&token=c0fee834-7e28-49e2-9a4c-091ea9d72ae9"}
                        alt="Our Blogs"
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                        data-ai-hint={"news hero"}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
                        <div className="flex items-center gap-4">
                            <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-md tracking-tight">
                                Latest Blogs
                            </h1>
                        </div>
                    </div>
                </motion.div>
            </section>

            <main className="relative z-10 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                 {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    </div>
                ) : (
                    <>
                        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
                             <Button
                                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                                onClick={() => setSelectedCategory('all')}
                                className="rounded-full"
                            >
                                All Categories
                            </Button>
                            {categories.map(category => (
                                <Button
                                    key={category}
                                    variant={selectedCategory === category ? 'default' : 'outline'}
                                    onClick={() => setSelectedCategory(category)}
                                    className="rounded-full"
                                >
                                    <Tag className="w-4 h-4 mr-2" /> {category}
                                </Button>
                            ))}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {filteredPosts.map((post, index) => (
                                <AnimateOnScroll key={post.id} delay={index * 100} className="h-full">
                                    <div
                                        className="bg-card rounded-lg shadow-lg overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                                    >
                                        <div className="relative w-full h-56">
                                            {post.imageUrl ? (
                                                <Image
                                                    src={post.imageUrl}
                                                    alt={post.title}
                                                    fill
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    className="object-cover"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.onerror = null;
                                                        target.src = 'https://placehold.co/400x250';
                                                    }}
                                                    data-ai-hint="blog abstract"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                                                    No Image
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-6 text-left flex flex-col flex-grow">
                                            <p className="text-muted-foreground text-sm mb-2">{new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                            <h3 className="text-xl font-semibold text-primary mb-3 line-clamp-2" dangerouslySetInnerHTML={{ __html: post.title }} />
                                            <p className="text-muted-foreground text-sm mb-2 flex items-center">
                                                <User className="w-4 h-4 mr-2 text-muted-foreground" /> {post.author || 'aLphabet School'}
                                            </p>
                                            <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>
                                            <Link href={`/blogDetails/${post.id}`} className="text-primary-foreground hover:text-primary-foreground font-medium flex items-center group mt-auto bg-primary hover:bg-primary/90 rounded-full px-4 py-2 w-fit text-sm">
                                                Read Article
                                                <span className="ml-1 transition-transform duration-200 group-hover:translate-x-1">&#8594;</span>
                                            </Link>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            ))}
                        </div>
                         {filteredPosts.length === 0 && !isLoading && (
                            <div className="text-center col-span-full py-16">
                                <p className="text-muted-foreground text-lg">No posts found in this category.</p>
                            </div>
                        )}
                    </>
                )}
                </div>
            </main>
        </div>
    );
}
