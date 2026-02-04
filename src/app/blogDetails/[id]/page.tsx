'use client';

import BlogDetailsContent from './_components/blog-details-content';

type Props = {
  params: { id: string }
}

export default function BlogDetailsPage({ params }: Props) {
    // This page is a client component to prevent build errors related to
    // server-side data fetching for dynamic routes.
    // The BlogDetailsContent component handles its own data fetching.
    return <BlogDetailsContent postId={params.id} />;
}
