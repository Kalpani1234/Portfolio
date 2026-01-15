import type { Metadata } from 'next';
import { NavBar } from '@/components/ui';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About | Nethma Kalpani',
  description:
    'Learn about Nethma Kalpani, a passionate researcher and educator in Computer Science specializing in AI, Machine Learning, Deep Learning and Network Security.',
  keywords: [
    'Nethma Kalpani',
    'Computer Science',
    'Research',
    'Education',
    'Academic',
  ],
  authors: [{ name: 'Nethma Kalpani' }],
  creator: 'Nethma Kalpani',
  publisher: 'Nethma Kalpani',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'About | Nethma Kalpani',
    description:
      'Learn about Nethma Kalpani, a passionate researcher and educator in Computer Science specializing in AI, Machine Learning, Deep Learning and Network Security.',
    url: 'https://nethmakalpani.com/about',
    siteName: 'Nethma Kalpani Portfolio',
    images: [
      {
        url: '/nethma.jpg',
        width: 1200,
        height: 630,
        alt: 'Nethma Kalpani - Researcher and Educator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavBar />
      {children}
    </>
  );
}
