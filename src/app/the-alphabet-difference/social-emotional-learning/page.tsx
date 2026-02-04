import SelContent from './_components/sel-content';
import placeholderImages from '@/lib/placeholder-images.json';

export default function SocialEmotionalLearningPage() {
    const { selHero, kindnessJournal, kindnessClass } = placeholderImages;
    return <SelContent 
        heroImage={selHero}
        kindnessJournalImage={kindnessJournal}
        kindnessClassImage={kindnessClass}
    />;
}
