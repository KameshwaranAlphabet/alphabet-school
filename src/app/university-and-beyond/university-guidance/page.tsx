
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import type { Metadata } from 'next';

const UniversityGuidanceContent = dynamic(
  () => import('./_components/university-guidance-content'),
  { ssr: false }
);

export const metadata: Metadata = {
    title: 'University Guidance',
    description: 'Explore aLphabet\'s personalized and continuous career counselling journey, guiding students from middle school to university placements.',
};

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-24">
        <Skeleton className="h-48 w-full" />
    </div>
);


export default function UniversityGuidancePage() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <UniversityGuidanceContent />
        </Suspense>
    );
}
