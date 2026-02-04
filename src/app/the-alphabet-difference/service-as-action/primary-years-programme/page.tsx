
import ServiceAsActionPYPContent from "./_components/service-as-action-pyp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Service as Action in the PYP',
    description: 'Discover how PYP students at aLphabet engage in meaningful community service, turning learning into action.',
};

export default function ServiceAsActionPYPPage() {
    return <ServiceAsActionPYPContent />;
}
