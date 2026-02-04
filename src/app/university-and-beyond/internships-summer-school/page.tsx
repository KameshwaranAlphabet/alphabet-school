
import InternshipsSummerSchoolContent from "./_components/internships-summer-school-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Internships & Summer School',
    description: 'Explore internship opportunities and summer school programs at aLphabet International School to gain real-world experience and skills.',
};

export default function InternshipsSummerSchoolPage() {
    return <InternshipsSummerSchoolContent />;
}
