
import IbPageContent from "./_components/ib-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'International Baccalaureate (IB) Curriculum | aLphabet School Chennai',
    description: 'Explore the globally-recognized International Baccalaureate (IB) curriculum at aLphabet School, Chennai. Learn about our IB continuum programmes (PYP, MYP, DP) designed to develop inquiring, knowledgeable, and caring young people.',
    openGraph: {
        title: 'The IB Curriculum at aLphabet | Top IB School in Chennai',
        description: 'Discover how IB learning shapes inquiry, reflection, and action at one of Chennai\'s best international schools.',
    },
};

export default function TheInternationalBaccalaureatePage() {
  return <IbPageContent />;
}
