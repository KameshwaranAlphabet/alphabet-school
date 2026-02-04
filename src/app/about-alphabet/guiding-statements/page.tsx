
import GuidingStatementsContent from './_components/guiding-statements-content';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Guiding Statements – Our Vision & Mission',
    description: 'Explore the vision, mission, and core values that guide aLphabet International School’s approach to education.',
    openGraph: {
        title: 'Our Vision & Mission',
        description: 'Learn about the principles that shape our educational community.',
    },
};


export default function GuidingStatementsPage() {
  return <GuidingStatementsContent />;
}
