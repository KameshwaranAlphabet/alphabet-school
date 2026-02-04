

import ArtsContent from "./_components/arts-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'The Arts at aLphabet',
    description: 'Discover how our arts program fosters creativity, critical thinking, and cultural understanding across the IB continuum.',
};


export default function ArtsPage() {
    return <ArtsContent />;
}
