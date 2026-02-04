
import ArtExpoContent from "./_components/art-expo-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Art Expo',
    description: 'Explore the creative works of aLphabet students at our annual Art Expo.',
};

export default function ArtExpoPage() {
    return <ArtExpoContent />;
}
