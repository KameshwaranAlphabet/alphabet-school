
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import NewsArticleForm from '@/components/admin/NewsArticleForm';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function NewArticlePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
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

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Create New Blog</h1>
      <NewsArticleForm />
    </div>
  );
}
