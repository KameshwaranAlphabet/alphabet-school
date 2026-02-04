
import type {Metadata} from 'next';
import './globals.css';
import Header from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster"
import { FirebaseClientProvider } from '@/firebase';
import { Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';
import Chatbot from '@/components/layout/chatbot';
import AdmissionPopup from '@/components/layout/admission-popup';
import React from 'react';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://myalphabet.school'),
  title: {
    default: 'Best IB School in Chennai | aLphabet internationaL schooL',
    template: '%s | aLphabet internationaL schooL',
  },
  description: 'aLphabet is one of the best IB schools in Chennai and widely considered the best school in Chennai for a holistic, international education. We offer the full IB continuum (PYP, MYP, DP) and nurture curious, compassionate, and globally-minded learners. Discover our world-class education.',
  icons: {
    icon: 'https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/alphabet%20favicon.png?alt=media&token=5fbf5a05-3ba8-4cfa-b68d-7635f2a5b42f',
  },
  openGraph: {
    title: 'aLphabet International School | Top IB School in Chennai',
    description: 'A forward-thinking educational institution nurturing curious, compassionate, and internationally minded learners.',
    url: 'https://myalphabet.school',
    siteName: 'aLphabet International School',
    images: [
      {
        url: 'https://alphabet.school/og-image.png', // Assuming you will have an OG image at this path
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "aLphabet International School",
  "url": "https://myalphabet.school",
  "logo": "https://firebasestorage.googleapis.com/v0/b/myalphabet-beta1.firebasestorage.app/o/aLphabet%20logo%20Black.png?alt=media&token=862de3b3-431b-445f-87d4-2c0aec6f3f2a",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-93838-38777",
    "contactType": "General Inquiries",
    "email": "mail@alphabet.school"
  },
  "address": [
    {
      "@type": "PostalAddress",
      "streetAddress": "No. 3, MGR Salai",
      "addressLocality": "Palavakkam",
      "addressRegion": "Chennai",
      "postalCode": "600041",
      "addressCountry": "IN",
      "name": "Palavakkam Campus"
    },
    {
      "@type": "PostalAddress",
      "streetAddress": "178, St. Mary's Road",
      "addressLocality": "Alwarpet",
      "addressRegion": "Chennai",
      "postalCode": "600018",
      "addressCountry": "IN",
      "name": "St. Mary's Road Campus"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/aLphabet.Chennai/",
    "https://x.com/alphabetschool",
    "https://www.instagram.com/alphabet.school/",
    "https://linkedin.com/company/alphabet-international-school/",
    "https://www.youtube.com/channel/UCwyivjWX13OIbN35IFBpKuw"
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "url": "https://myalphabet.school/",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://myalphabet.school/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", poppins.variable)}>
       <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Chatbot />
          <AdmissionPopup />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
