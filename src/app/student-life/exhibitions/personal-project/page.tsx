
import PersonalProjectContent from "./_components/personal-project-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'MYP Personal Project | aLphabet International School',
    description: 'Learn about the MYP Personal Project, a culminating self-directed inquiry where students explore a passion and showcase their skills.',
    openGraph: {
        title: 'The MYP Personal Project at aLphabet',
        description: 'A journey of passion, discovery, and independent learning for our Grade 9 and 10 students.',
    },
};

export default function PersonalProjectPage() {
    return <PersonalProjectContent />;
}
