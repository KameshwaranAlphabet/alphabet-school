'use client';

import Image from 'next/image';
import { User, Calendar, Tag, Camera, Link as LinkIcon, Facebook, Linkedin, Twitter, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';
import { slugify } from '@/lib/utils';
import AnimateOnScroll from '@/components/ui/animate-on-scroll';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

interface Post {
    id: string;
    title: string;
    content: string;
    publishedAt: string;
    imageUrl: string;
    category: string;
    author?: string;
    excerpt?: string;
    contentImageUrls?: string[];
}

export default function BlogDetailsContent({ postId }: { postId: string }) {
    const firestore = useFirestore();
    const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>([]);
    const [currentUrl, setCurrentUrl] = useState('');

    const postRef = useMemoFirebase(
        () => (firestore ? doc(firestore, 'newsArticles', postId) : null),
        [firestore, postId]
    );
    const { data: post, isLoading } = useDoc<Post>(postRef);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setCurrentUrl(window.location.href);
        }
        if (post?.title) {
            document.title = `${post.title} | aLphabet International School`;
        }
    }, [post]);

    const contentWithIds = useMemo(() => {
        if (!post?.content) return '';
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = post.content;
        const headingElements = tempDiv.querySelectorAll('h1, h2, h3, h4');
        const extractedHeadings: { id: string; text: string; level: number }[] = [];
        headingElements.forEach(h => {
            const text = h.textContent || '';
            const id = slugify(text);
            h.id = id;
            extractedHeadings.push({
                id: id,
                text: text,
                level: parseInt(h.tagName.substring(1))
            });
        });
        setHeadings(extractedHeadings);
        return tempDiv.innerHTML;
    }, [post]);

    if (isLoading) {
        return (
             <div className="bg-background text-foreground -mt-[96px]">
                <section className="relative h-[106vh] w-full bg-muted animate-pulse"></section>
                <div className="container mx-auto max-w-6xl py-12 px-4">
                  <div className="grid lg:grid-cols-3 gap-x-12">
                      <main className="lg:col-span-2 space-y-6">
                           <Skeleton className="h-10 w-3/4" />
                           <Skeleton className="h-6 w-1/2" />
                           <Skeleton className="h-80 w-full" />
                           <Skeleton className="h-6 w-full" />
                           <Skeleton className="h-6 w-full" />
                           <Skeleton className="h-6 w-5/6" />
                      </main>
                       <aside className="hidden lg:block">
                          <div className="sticky top-28 space-y-8">
                               <div className="border-l-2 border-border pl-4 space-y-3">
                                   <Skeleton className="h-4 w-24" />
                                   <Skeleton className="h-4 w-32" />
                                   <Skeleton className="h-4 w-28" />
                               </div>
                          </div>
                      </aside>
                  </div>
                </div>
            </div>
        );
    }
    
    if (!post) {
        return <div className="container mx-auto py-12 text-center">Post not found.</div>
    }

    const { title, author, publishedAt, category, imageUrl } = post;
    const postDate = new Date(publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    
    const encodedUrl = encodeURIComponent(currentUrl);
    const encodedTitle = encodeURIComponent(title);

    const blogPostingSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "image": post.imageUrl,
        "author": {
            "@type": "Organization",
            "name": post.author || "aLphabet School"
        },
        "publisher": {
            "@type": "Organization",
            "name": "aLphabet International School",
            "logo": {
                "@type": "ImageObject",
                "url": "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/aLphabet%20logo%20Black.png?alt=media&token=862de3b3-431b-445f-87d4-2c0aec6f3f2a"
            }
        },
        "datePublished": post.publishedAt,
        "dateModified": post.publishedAt,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": currentUrl
        },
        "articleBody": post.content.replace(/<[^>]*>?/gm, '')
    };

    return (
        <div className="bg-background text-foreground -mt-[96px]">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
                />
            </head>
            <section className="relative h-[106vh] w-full flex items-end justify-start text-white overflow-hidden">
                <motion.div
                    initial={{ y: "-100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute inset-0 w-full h-full"
                >
                    {imageUrl && (
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-primary/50" />
                    <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-24">
                        <div className="flex items-center gap-4">
                             <div className="w-1.5 h-16 md:h-20 bg-accent"></div>
                            <h1 className="text-4xl md:text-5xl font-headline font-bold drop-shadow-md tracking-tight max-w-3xl" dangerouslySetInnerHTML={{ __html: title }} />
                        </div>
                    </div>
                </motion.div>
            </section>
            
            <div className="relative z-10 bg-background">
              <div className="container mx-auto max-w-6xl py-12 px-4">
                  <div className="grid lg:grid-cols-3 gap-x-12">
                      <main className="lg:col-span-2">
                           <div className="mb-8">
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted-foreground text-sm mb-4">
                                  {category && (
                                      <div className="flex items-center gap-2 font-semibold text-primary">
                                          <Tag className="h-4 w-4" />
                                          <span>{category}</span>
                                      </div>
                                  )}
                                  <div className="flex items-center gap-2">
                                      <Calendar className="h-4 w-4" />
                                      <span>{postDate}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    <span>By {author || 'aLphabet School'}</span>
                                  </div>
                              </div>
                          </div>

                          <div
                              className="prose prose-lg max-w-none text-foreground/90 prose-headings:text-primary prose-headings:scroll-mt-24 prose-img:rounded-lg prose-img:shadow-md"
                              dangerouslySetInnerHTML={{ __html: contentWithIds }}
                          />
                      </main>

                      <aside className="hidden lg:block">
                          <div className="sticky top-28 space-y-8">
                              {headings.length > 0 && (
                                  <div className="border-l-2 border-border pl-4">
                                      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">On this page</h3>
                                      <ul className="space-y-2">
                                          {headings.map(h => (
                                              <li key={h.id}>
                                                  <a href={`#${h.id}`} className="text-sm text-foreground/80 hover:text-primary transition-colors">
                                                      {h.text}
                                                  </a>
                                              </li>
                                          ))}
                                      </ul>
                                  </div>
                              )}
                               <div>
                                  <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">Share</h3>
                                  <div className="flex items-center gap-4">
                                      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></a>
                                      <a href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></a>
                                      <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></a>
                                  </div>
                              </div>
                          </div>
                      </aside>
                  </div>
                  
                  {post.contentImageUrls && post.contentImageUrls.length > 0 && (
                        <AnimateOnScroll className="mt-16">
                            <section>
                                <div className="text-center mb-12">
                                    <h2 className="text-3xl font-headline font-bold text-primary flex items-center justify-center gap-3">
                                        <Camera /> Gallery
                                    </h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {post.contentImageUrls.map((url, index) => (
                                        <div key={index} className="relative aspect-video rounded-lg overflow-hidden shadow-lg group">
                                            <Image
                                                src={url}
                                                alt={`Content image ${index + 1}`}
                                                fill
                                                sizes="(max-width: 640px) 100vw, 50vw"
                                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </AnimateOnScroll>
                    )}
              </div>
            </div>
        </div>
    );
}
