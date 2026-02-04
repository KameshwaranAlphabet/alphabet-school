'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function EypRedirectPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/pathways/kindergarten');
  }, [router]);
  return null;
}
