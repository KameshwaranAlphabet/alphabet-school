
import StMarysRoadContent from "./_components/st-marys-road-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'St. Mary’s Road Campus – aLphabet School Chennai',
    description: 'Explore our St. Mary’s Road campus offering world-class learning and community spaces in Chennai.',
    openGraph: {
        title: 'St. Mary’s Road Campus',
        description: 'Experience modern learning spaces designed for curiosity and creativity.',
    },
};

export default function StMarysRoadPage() {
  return <StMarysRoadContent />;
}
