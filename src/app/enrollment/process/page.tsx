
import ProcessContent from './_components/process-content';
import placeholderImages from '@/lib/placeholder-images.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'IB School Admission Process | Apply to aLphabet School Chennai',
    description: 'Your guide to the admissions process at aLphabet International School, a leading IB school in Chennai. Find step-by-step information on applications, interviews, and enrollment for our PYP, MYP, and DP programmes.',
};

export default function AdmissionsPage() {
    const { admissionProcessHero } = placeholderImages;
    return <ProcessContent heroImage={admissionProcessHero} />;
}
