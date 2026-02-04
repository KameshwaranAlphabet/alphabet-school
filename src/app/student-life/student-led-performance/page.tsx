import StudentLedPerformanceContent from "./_components/student-led-performance-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Student-led Performances',
    description: 'Discover the vibrant, student-led performances that bring our campus to life, from flash mobs to peer mentorship in the arts.',
};

export default function StudentLedPerformancePage() {
    return <StudentLedPerformanceContent />;
}
