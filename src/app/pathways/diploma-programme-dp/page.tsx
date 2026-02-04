
import type { Metadata } from 'next';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const DPPageContent = dynamic(() => import('./_components/dp-content'), {
  suspense: true,
});

export const metadata: Metadata = {
    title: 'IB Diploma Programme (DP) in Chennai | aLphabet School',
    description: 'Prepare for top universities worldwide with the rigorous IB Diploma Programme (DP) at aLphabet International School, a leading IB school in Chennai.',
    openGraph: {
        title: 'IB Diploma Programme (DP) | aLphabet International School Chennai',
        description: 'Equipping future leaders with critical thinking and research skills for university success.',
    },
};

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-24">
        <Skeleton className="h-48 w-full mb-8" />
        <div className="grid md:grid-cols-3 gap-8">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
        </div>
    </div>
);


export default function DPPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <DPPageContent />
    </Suspense>
  );
}
