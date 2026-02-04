
import StudentLeadershipContent from "./_components/student-union-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Student Leadership',
    description: 'Discover the heartbeat of student leadership at aLphabet, where students drive initiatives, amplify voices, and shape our community.',
};

export default function StudentLeadershipPage() {
    return <StudentLeadershipContent />;
}
