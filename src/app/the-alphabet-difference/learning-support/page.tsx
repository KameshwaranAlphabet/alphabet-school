
import LearningSupportContent from './_components/learning-support-content';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Learning Support at aLphabet | Inclusive Education',
    description: 'Explore aLphabet\'s comprehensive learning support system, including ESL, inclusive support, and academic guidance to nurture every learner\'s unique journey.',
    openGraph: {
        title: 'Learning Support for Every Student | aLphabet School',
        description: 'Providing tailored support to ensure every child has the resources and environment to succeed.',
    },
};

export default function LearningSupportPage() {
    return <LearningSupportContent />;
}
