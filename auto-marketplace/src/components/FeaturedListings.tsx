'use client';

import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';

const featuredCars = [
  {
    id: 1,
    brand: 'BMW',
    model: 'X5',
    year: 2021,
    price: 58500,
    mileage: 24000,
    fuel: 'Diesel',
    location: 'Los Angeles, CA',
    image: '🚙',
    verified: true,
  },
  {
    id: 2,
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2020,
    price: 45600,
    mileage: 32000,
    fuel: 'Gasoline',
    location: 'New York, NY',
    image: '🚗',
    verified: true,
  },
  {
    id: 3,
    brand: 'Tesla',
    model: 'Model Y',
    year: 2023,
    price: 62000,
    mileage: 8500,
    fuel: 'Electric',
    location: 'San Francisco, CA',
    image: '⚡',
    verified: true,
  },
  {
    id: 4,
    brand: 'Toyota',
    model: 'Camry',
    year: 2022,
    price: 28900,
    mileage: 16000,
    fuel: 'Hybrid',
    location: 'Chicago, IL',
    image: '🚗',
    verified: false,
  },
];

export default function FeaturedListings() {
  const t = useTranslations('featured');
  const locale = useLocale();

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">{t('title')}</h2>
          <Link href={`/${locale}/search`} className="btn btn-primary">
            {t('viewAll')}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => {
            const safePrice = Number.isFinite(Number(car.price)) ? Number(car.price).toLocaleString() : 'N/A';
            const safeMileage = Number.isFinite(Number(car.mileage)) ? Number(car.mileage).toLocaleString() : 'N/A';
            const safeYear = car.year ?? 'N/A';
            const safeFuel = car.fuel ?? 'Unknown';
            const safeLocation = car.location ?? 'Unknown location';
            const safeImage = car.image ?? '🚘';

            return (
              <Link key={car.id} href={`/${locale}/cars/${car.id}`} className="card overflow-hidden group">
                {/* Image */}
                <div className="relative w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-6xl group-hover:bg-gray-400 transition-colors">
                  {safeImage}
                  {car.verified && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                      ✓ {t('verified')}
                    </div>
                  )}
                </div>

              {/* Details */}
              <div className="p-4">
                <div className="mb-2">
                  <h3 className="font-bold text-lg">
                    {car.brand ?? 'Unknown'} {car.model ?? 'Car'}
                  </h3>
                  <p className="text-gray-500 text-sm">{safeYear}</p>
                </div>

                {/* Price */}
                <div className="mb-3 flex items-baseline">
                  <span className="text-2xl font-bold text-blue-600">${safePrice}</span>
                </div>

                {/* Specs */}
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>{t('mileage')}</span>
                    <span className="font-medium">{safeMileage} {t('mi')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{t('fuel')}</span>
                    <span className="font-medium">{safeFuel}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{t('location')}</span>
                    <span className="font-medium">📍 {safeLocation}</span>
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full mt-4 btn btn-secondary text-sm">
                  {t('viewDetails')}
                </button>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
