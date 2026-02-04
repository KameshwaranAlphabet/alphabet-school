
import ReportIssueContent from "./_components/report-issue-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Report an Issue',
    description: 'Report a technical issue or provide feedback about the aLphabet International School website.',
    robots: {
        index: false,
        follow: false,
    }
};

export default function ReportIssuePage() {
    return <ReportIssueContent />;
}
