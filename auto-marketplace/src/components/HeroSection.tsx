'use client';

import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';

export default function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            {t('headline')}
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-12">
            {t('subheadline')}
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Link href={`/${locale}/search`} className="btn btn-primary whitespace-nowrap">
                {t('search')}
              </Link>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href={`/${locale}/search`} className="btn btn-primary text-lg px-8 py-4">
              {t('buyButton')}
            </Link>
            <Link href={`/${locale}/sell`} className="btn bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-4">
              {t('sellButton')}
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Car Cards Preview */}
      <div className="relative h-32 sm:h-48 overflow-hidden">
        <div className="flex justify-center gap-6 px-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="hidden lg:flex flex-col items-center animate-bounce"
              style={{ animationDelay: `${item * 0.2}s` }}
            >
              <div className="w-32 h-24 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
