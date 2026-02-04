
import CampusesContent from "./_components/campuses-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Our Modern School Campuses in Chennai | aLphabet International',
    description: 'Explore the vibrant, state-of-the-art campuses of aLphabet International School in Chennai. Visit our Palavakkam and St. Mary\'s Road locations, designed for 21st-century learning and student well-being.',
};

export default function CampusesPage() {
    return <CampusesContent />;
}
