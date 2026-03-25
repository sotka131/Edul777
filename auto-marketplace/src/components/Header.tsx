'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const t = useTranslations('navigation');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">AM</span>
            </div>
            <span className="text-xl font-bold text-gray-900">AutoMarket</span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/search"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              {t('buy')}
            </Link>
            <Link
              href="/sell"
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              {t('sell')}
            </Link>
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />

            <Link href="/dashboard" className="btn btn-outline hidden sm:inline-block">
              {t('dashboard')}
            </Link>
            <Link href="/login" className="btn btn-primary hidden sm:inline-block">
              {t('login')}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/search"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              {t('buy')}
            </Link>
            <Link
              href="/sell"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              {t('sell')}
            </Link>
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
            >
              {t('dashboard')}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
