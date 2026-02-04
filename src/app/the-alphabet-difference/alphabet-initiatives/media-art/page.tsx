
import MediaArtContent from "./_components/media-art-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Media Art',
    description: 'Explore the world of digital creativity and storytelling through our Media Art program.',
};

export default function MediaArtPage() {
    return <MediaArtContent />;
}
