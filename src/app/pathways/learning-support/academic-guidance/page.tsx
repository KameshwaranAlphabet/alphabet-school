
import AcademicGuidanceContent from "./_components/academic-guidance-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Academic Guidance',
    description: 'Guiding students to identify their strengths, set meaningful goals, and develop habits for lifelong learning.',
};

export default function AcademicGuidancePage() {
    return <AcademicGuidanceContent />;
}
