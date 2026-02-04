
import CelebrationsOfLearningContent from "./_components/celebrations-of-learning-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Celebrations of Learning | aLphabet International School',
    description: 'Explore how students at aLphabet showcase their learning and growth through Student-Led Conferences, End of Unit Celebrations, and MYP Showcases.',
    openGraph: {
        title: 'Celebrations of Learning at aLphabet',
        description: 'See how our students take ownership of their learning journey and celebrate their achievements with the community.',
    },
};

export default function CelebrationsOfLearningPage() {
    return <CelebrationsOfLearningContent />;
}
