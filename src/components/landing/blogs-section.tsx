"use client";

import { User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import AnimateOnScroll from '../ui/animate-on-scroll';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

interface BlogPost {
    id: string;
    title: string;
    publishedAt: string;
    author?: string;
    imageUrl: string;
    excerpt: string;
}

const BlogsSection = () => {
    const firestore = useFirestore();

    const blogPostsQuery = useMemoFirebase(
      () => (firestore ? query(collection(firestore, 'newsArticles'), orderBy('publishedAt', 'desc'), limit(3)) : null),
      [firestore]
    );

    const { data: blogPosts, isLoading } = useCollection<BlogPost>(blogPostsQuery);

    return (
        <section id="blogs" className="py-12 md:py-16 bg-background">
            <div className="container mx-auto text-center px-4">
                <AnimateOnScroll>
                    <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary inline-block">Our Latest Blogs</h2>
                    <div className="mt-4 h-1.5 w-32 bg-accent mx-auto"></div>
                </AnimateOnScroll>
                <AnimateOnScroll delay={150}>
                    <p className="text-muted-foreground text-lg max-w-3xl mx-auto mt-6 mb-12">
                        Dive deeper into educational insights, school news, and thought leadership from our community.
                    </p>
                </AnimateOnScroll>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {isLoading ? (
                         [...Array(3)].map((_, i) => (
                             <AnimateOnScroll key={i} delay={300 + i * 150} className="h-full">
                                <div className="bg-card rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
                                    <div className="animate-pulse bg-muted h-56 w-full"></div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="animate-pulse bg-muted h-4 w-24 mb-2"></div>
                                        <div className="animate-pulse bg-muted h-6 w-full mb-3"></div>
                                        <div className="animate-pulse bg-muted h-4 w-32 mb-4"></div>
                                        <div className="space-y-2 flex-grow">
                                            <div className="animate-pulse bg-muted h-4 w-full"></div>
                                            <div className="animate-pulse bg-muted h-4 w-full"></div>
                                            <div className="animate-pulse bg-muted h-4 w-2/3"></div>
                                        </div>
                                        <div className="animate-pulse bg-muted h-9 w-32 mt-4 rounded-full"></div>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                         ))
                    ) : blogPosts && blogPosts.length > 0 ? blogPosts.map((post, index) => (
                        <AnimateOnScroll key={post.id} delay={300 + index * 150} className="h-full">
                            <div
                                className="bg-card rounded-lg shadow-lg overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
                            >
                                <div className="relative w-full h-56">
                                    <Image
                                        src={post.imageUrl}
                                        alt={post.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.onerror = null;
                                            target.src = 'https://placehold.co/400/250';
                                        }}
                                        data-ai-hint="blog abstract"
                                    />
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
                    )) : (
                        <p className="text-muted-foreground col-span-3">No blog articles available at the moment.</p>
                    )}
                </div>

                <AnimateOnScroll delay={500}>
                    <div className="mt-12">
                        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full">
                           <Link href="/blogDetails">View All Blogs</Link>
                        </Button>
                    </div>
                </AnimateOnScroll>
            </div>
        </section>
    );
};

export default BlogsSection;
