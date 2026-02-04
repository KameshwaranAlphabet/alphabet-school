
import MarathonContent from "./_components/marathon-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'aLphabet Run Club',
    description: 'Join the aLphabet Run Club – a celebration of endurance, spirit, and togetherness.',
};

export default function MarathonPage() {
    return <MarathonContent />;
}
