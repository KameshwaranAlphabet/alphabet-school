
import FaqContent from "./_components/faq-content";
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQs',
    description: 'Find answers to frequently asked questions about admissions, curriculum, and student life at aLphabet International School.',
};


export default function HaveAQuestionPage() {
    return <FaqContent />;
}
