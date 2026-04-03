import type { Metadata } from 'next';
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
      <div>Header</div>
    </div>
  );
}
