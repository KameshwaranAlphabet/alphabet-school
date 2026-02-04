
import InnovationAndTechnologyPageContent from "./_components/innovation-and-technology-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Innovation & Technology | aLphabet International School',
    description: 'Discover how aLphabet integrates technology and innovation into learning, from our Apple-enabled campus and Google Workspace to Coding Club and the Spark Tank initiative.',
    openGraph: {
        title: 'Innovation & Technology at aLphabet',
        description: 'Preparing future-ready students by harmonizing technology with human values.',
    },
};


export default function InnovationAndTechnologyPage() {
    return <InnovationAndTechnologyPageContent />;
}
