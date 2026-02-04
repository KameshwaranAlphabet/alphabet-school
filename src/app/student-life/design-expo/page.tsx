
import DesignExpoContent from "./_components/design-expo-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Annual Design Expo | aLphabet International School',
    description: 'Experience the innovation and creativity of aLphabet students at our Annual Design Expo, where design thinking meets real-world problem-solving.',
    openGraph: {
        title: 'aLphabet Design Expo | Where Innovation Takes Shape',
        description: 'A vibrant showcase of student ingenuity and design thinking.',
    },
};

export default function DesignExpoPage() {
    return <DesignExpoContent />;
}
