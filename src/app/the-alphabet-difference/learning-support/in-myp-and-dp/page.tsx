
import InMypAndDpContent from "./_components/in-myp-and-dp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Support in MYP & DP',
    description: 'Learn about our tailored academic and language guidance programs for MYP and DP students, including ESL, English B, and Self-Taught Korean.',
};

export default function InMypAndDpPage() {
    return <InMypAndDpContent />;
}
