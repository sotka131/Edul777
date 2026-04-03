'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

const categories = [
  { id: 'suv', icon: '🚙', count: 2540 },
  { id: 'sedan', icon: '🚗', count: 3120 },
  { id: 'electric', icon: '⚡', count: 890 },
  { id: 'luxury', icon: '👑', count: 456 },
  { id: 'family', icon: '👨‍👩‍👧‍👦', count: 1850 },
];

export default function CategoriesSection() {
  const t = useTranslations('categories');

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">{t('title')}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/search?category=${category.id}`}
              className="card p-6 text-center hover:bg-blue-50 group cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="font-bold text-lg mb-2">{t(category.id as any)}</h3>
              <p className="text-gray-500 text-sm">{category.count} {t('listings')}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
