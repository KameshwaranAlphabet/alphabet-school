
import ServiceAsActionMYPContent from "./_components/service-as-action-myp-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Service as Action in the MYP',
    description: 'Discover how MYP students at aLphabet engage in meaningful community service, culminating in the Community and Personal Projects.',
};

export default function ServiceAsActionMYPPage() {
    return <ServiceAsActionMYPContent />;
}
