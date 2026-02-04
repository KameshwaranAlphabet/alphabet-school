
import WellbeingAndMentalHealthContent from "./_components/wellbeing-and-mental-health-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Wellbeing & Mental Health | aLphabet International School',
    description: 'Learn about our commitment to student wellbeing, featuring our Wellbeing Committee, daily mindfulness practices, and a supportive community culture.',
    openGraph: {
        title: 'Fostering Wellbeing and Mental Health at aLphabet',
        description: 'Providing a culture of care, support, and resilience for every member of our school community.',
    },
};

export default function WellbeingAndMentalHealthPage() {
    return <WellbeingAndMentalHealthContent />;
}
