'use client';

import { useLocale } from 'next-intl';
import { useTranslations } from '@/src/lib/translations';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

const mockFavorites = [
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
    savedDate: '2024-03-20',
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
    savedDate: '2024-03-18',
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
    savedDate: '2024-03-15',
  },
];

export default function FavoritesPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-2">Saved Cars</h1>
          <p className="text-gray-600 mb-8">
            You have {mockFavorites.length} cars saved
          </p>

          {mockFavorites.length === 0 ? (
            <div className="card p-12 text-center">
              <p className="text-2xl mb-4">❤️</p>
              <p className="text-gray-600 text-lg">No saved cars yet</p>
              <p className="text-gray-500 mb-6">
                Browse cars and click the heart icon to save your favorites
              </p>
              <Link href={`/${locale}/search`} className="btn btn-primary">
                Browse Cars
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockFavorites.map((car) => (
                <Link
                  key={car.id}
                  href={`/${locale}/cars/${car.id}`}
                  className="card overflow-hidden group relative"
                >
                  {/* Remove from favorites */}
                  <button className="absolute top-3 right-3 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-red-600 z-10">
                    ✕
                  </button>

                  {/* Image */}
                  <div className="w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-6xl group-hover:bg-gray-400 transition-colors">
                    {car.image}
                  </div>

                  {/* Details */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg">
                      {car.brand} {car.model}
                    </h3>
                    <p className="text-gray-500 text-sm mb-2">{car.year}</p>

                    <div className="mb-3">
                      <span className="text-2xl font-bold text-blue-600">
                        ${car.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="space-y-1 text-sm text-gray-600 mb-3">
                      <div className="flex justify-between">
                        <span>Mileage</span>
                        <span className="font-medium">
                          {car.mileage.toLocaleString()} mi
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fuel</span>
                        <span className="font-medium">{car.fuel}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>📍</span>
                        <span>{car.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400">
                      Saved {car.savedDate}
                    </p>

                    <button className="w-full mt-4 btn btn-secondary text-sm">
                      View Details
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
