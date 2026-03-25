'use client';

import { useTranslations } from 'next-intl';

const trustItems = [
  { icon: '✓', titleKey: 'verified', description: 'All sellers are verified and reviewed' },
  { icon: '🔍', titleKey: 'inspected', description: 'Every vehicle is inspected by experts' },
  { icon: '💰', titleKey: 'financing', description: 'Flexible financing options available' },
  { icon: '🔒', titleKey: 'secure', description: 'Secure payment and transaction handling' },
];

export default function TrustSection() {
  const t = useTranslations('trust');

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Why Choose AutoMarket
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{t(item.titleKey as any)}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
