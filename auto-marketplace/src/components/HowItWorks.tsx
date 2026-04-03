'use client';

import { useTranslations } from 'next-intl';

export default function HowItWorks() {
  const t = useTranslations('howItWorks');
  const buyerSteps = [
    {
      number: 1,
      id: 'browseCars'
    },
    {
      number: 2,
      id: 'compare'
    },
    {
      number: 3,
      id: 'contactSeller'
    },
    {
      number: 4,
      id: 'completePurchase'
    },
  ];

  const sellerSteps = [
    {
      number: 1,
      id: 'listYourCar'
    },
    {
      number: 2,
      id: 'getVerified'
    },
    {
      number: 3,
      id: 'receiveInquiries'
    },
    {
      number: 4,
      id: 'closeTheDeal'
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">{t('title')}</h2>

        {/* Buyer Flow */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-12 text-center">{t('forBuyers')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {buyerSteps.map((step) => (
              <div key={step.number} className="card p-6 text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.number}
                </div>
                <h4 className="font-bold text-lg mb-2">{t(`buyerSteps.${step.id}.title`)}</h4>
                <p className="text-gray-600">{t(`buyerSteps.${step.id}.description`)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Seller Flow */}
        <div>
          <h3 className="text-2xl font-bold mb-12 text-center">{t('forSellers')}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sellerSteps.map((step) => (
              <div key={step.number} className="card p-6 text-center">
                <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.number}
                </div>
                <h4 className="font-bold text-lg mb-2">{t(`sellerSteps.${step.id}.title`)}</h4>
                <p className="text-gray-600">{t(`sellerSteps.${step.id}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
