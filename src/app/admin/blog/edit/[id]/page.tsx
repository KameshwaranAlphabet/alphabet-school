
'use client';

import { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import NewsArticleForm from '@/components/admin/NewsArticleForm';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface NewsArticle {
  title: string;
  author: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
}

export default function EditArticlePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const params = useParams();
  const firestore = useFirestore();
  const { id } = params;

  const articleRef = useMemoFirebase(
    () => (firestore && id ? doc(firestore, 'newsArticles', id as string) : null),
    [firestore, id]
  );
  
  const { data: article, isLoading: isArticleLoading } = useDoc<NewsArticle>(articleRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);


  if (isUserLoading || isArticleLoading || !user) {
    return (
      <div className="flex justify-center items-center h-screen bg-background">
          <div className="w-48 h-48">
              <DotLottieReact
                  src="https://lottie.host/bff071f8-d82a-441e-b06a-f6d6c4faf253/laojHJOL5A.lottie"
                  loop
                  autoplay
              />
          </div>
      </div>
    );
  }
  
  if (!article) {
     return <div className="container mx-auto py-8 text-center">Article not found.</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Edit Blog Article</h1>
      <NewsArticleForm articleId={id as string} defaultValues={article} />
    </div>
  );
}
