
import ContactPageContent from "./_components/contact-page-content";
import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export const metadata: Metadata = {
    title: 'Contact aLphabet International School',
    description: 'Get in touch for admissions, partnerships, or general queries. We’d love to hear from you.',
    openGraph: {
        title: 'Contact aLphabet',
        description: 'Reach out to us for any school-related inquiries or collaborations.',
    },
};

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-24">
        <Skeleton className="h-96 w-full" />
    </div>
);


export default function ContactPage() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <ContactPageContent />
        </Suspense>
    );
}
