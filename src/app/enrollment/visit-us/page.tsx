
import { Suspense } from 'react';
import VisitUsContent from "./_components/visit-us-content";
import { Skeleton } from '@/components/ui/skeleton';

const LoadingFallback = () => (
    <div className="container mx-auto px-4 py-24">
        <Skeleton className="h-48 w-full" />
    </div>
);

export default function VisitUsPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <VisitUsContent />
    </Suspense>
  );
}
