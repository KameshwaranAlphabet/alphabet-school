
import PodcastContent from "./_components/podcast-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Podcast - Voices of ais',
    description: "Tune into 'Voices of ais', aLphabet's student-led podcast sharing stories and sparking conversations that matter.",
};

export default function PodcastPage() {
    return <PodcastContent />;
}
