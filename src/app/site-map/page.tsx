
import SiteMapContent from "./_components/site-map-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Site Map',
    description: 'An overview of the aLphabet International School website structure.',
};

export default function SiteMapPage() {
    return <SiteMapContent />;
}
