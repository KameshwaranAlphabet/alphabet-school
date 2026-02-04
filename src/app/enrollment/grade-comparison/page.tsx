
import GradeComparisonContent from "./_components/grade-comparison-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'School Grade Comparison | IB, UK, & K-12 Systems',
    description: 'Understand how grade levels at aLphabet International School compare with K-12 and UK curriculums. Our easy-to-use chart helps families navigate school transitions.',
    openGraph: {
        title: 'School Grade Comparison Chart | aLphabet International School',
        description: 'Compare IB programme years with other international and national school systems to find the right fit for your child.',
    },
};

export default function GradeComparisonPage() {
    return <GradeComparisonContent />;
}
