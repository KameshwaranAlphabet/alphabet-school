
import MYPPageContent from "./_components/myp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IB Middle Years Programme (MYP) in Chennai | aLphabet School',
    description: 'Discover the IB Middle Years Programme (MYP) at aLphabet, a top international school in Chennai. We encourage critical thinking and global awareness in adolescents.',
    openGraph: {
        title: 'Middle Years Programme (MYP) at aLphabet Chennai',
        description: 'Guiding adolescents to become responsible, reflective learners through the challenging MYP framework.',
    },
};

export default function MYPPage() {
  return <MYPPageContent />;
}
