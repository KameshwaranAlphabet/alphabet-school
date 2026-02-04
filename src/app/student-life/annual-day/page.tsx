
import AnnualDayContent from "./_components/annual-day-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Annual Day',
    description: 'Experience the magic of our Annual Day, a celebration of student talent in music, dance, and theatre.',
};

export default function AnnualDayPage() {
    return <AnnualDayContent />;
}
