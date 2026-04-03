'use client';

import { useLocale } from 'next-intl';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function NotFound() {
  const locale = useLocale();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="text-9xl font-bold text-gray-200 mb-4">404</div>
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            Sorry, we couldn't find what you're looking for.
          </p>
          <Link href={`/${locale}`} className="btn btn-primary">
            Go Back Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
