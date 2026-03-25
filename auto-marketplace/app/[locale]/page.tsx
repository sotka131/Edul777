'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import HeroSection from '@/src/components/HeroSection';
import CategoriesSection from '@/src/components/CategoriesSection';
import FeaturedListings from '@/src/components/FeaturedListings';
import TrustSection from '@/src/components/TrustSection';
import HowItWorks from '@/src/components/HowItWorks';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <FeaturedListings />
        <HowItWorks />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}
