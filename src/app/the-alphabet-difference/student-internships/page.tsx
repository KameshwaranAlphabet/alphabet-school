import StudentInternshipsContent from "./_components/student-internships-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Student Internships',
    description: 'Explore our Parent-Led Internship, Mentorship & Shadowing Program for students in Grades 9-12.',
};

export default function StudentInternshipsPage() {
    return <StudentInternshipsContent />;
}
