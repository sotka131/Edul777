'use client';

import { useTranslations } from '@/src/lib/translations';
import Link from 'next/link';
import { useState } from 'react';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

const mockCars = [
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
  {
    id: 5,
    brand: 'Audi',
    model: 'A4',
    year: 2021,
    price: 35400,
    mileage: 28000,
    fuel: 'Gasoline',
    location: 'Boston, MA',
    image: '🚗',
    verified: true,
  },
  {
    id: 6,
    brand: 'Honda',
    model: 'Civic',
    year: 2020,
    price: 22500,
    mileage: 45000,
    fuel: 'Gasoline',
    location: 'Houston, TX',
    image: '🚗',
    verified: false,
  },
];

export default function SearchPage() {
  const t = useTranslations();
  const [sortBy, setSortBy] = useState('newest');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(100000);

  const filteredCars = mockCars.filter(
    (car) => car.price >= minPrice && car.price <= maxPrice
  );

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === 'newest') return b.year - a.year;
    if (sortBy === 'priceLowToHigh') return a.price - b.price;
    if (sortBy === 'priceHighToLow') return b.price - a.price;
    return 0;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">{t('search.title')}</h1>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-20">
                <h2 className="font-bold text-lg mb-6">{t('common.filter')}</h2>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="font-medium text-sm mb-2 block">
                    {t('filter.priceRange')}
                  </label>
                  <div className="space-y-3">
                    <input
                      type="number"
                      min="0"
                      value={minPrice}
                      onChange={(e) => setMinPrice(Number(e.target.value))}
                      className="input text-sm"
                      placeholder={t('filter.min')}
                    />
                    <input
                      type="number"
                      max="100000"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(Number(e.target.value))}
                      className="input text-sm"
                      placeholder={t('filter.max')}
                    />
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="mb-6">
                  <label className="font-medium text-sm mb-2 block">
                    {t('filter.brand')}
                  </label>
                  <select className="input text-sm">
                    <option>All Brands</option>
                    <option>BMW</option>
                    <option>Mercedes-Benz</option>
                    <option>Tesla</option>
                    <option>Toyota</option>
                    <option>Audi</option>
                    <option>Honda</option>
                  </select>
                </div>

                {/* Year Filter */}
                <div className="mb-6">
                  <label className="font-medium text-sm mb-2 block">
                    {t('filter.year')}
                  </label>
                  <select className="input text-sm">
                    <option>All Years</option>
                    <option>2023</option>
                    <option>2022</option>
                    <option>2021</option>
                    <option>2020</option>
                  </select>
                </div>

                {/* Fuel Type */}
                <div className="mb-6">
                  <label className="font-medium text-sm mb-2 block">
                    {t('filter.fuelType')}
                  </label>
                  <div className="space-y-2">
                    {['Gasoline', 'Diesel', 'Electric', 'Hybrid'].map((fuel) => (
                      <label key={fuel} className="flex items-center gap-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">{fuel}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button className="w-full btn btn-primary">
                  {t('filter.apply')}
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="lg:col-span-3">
              {/* Sort Bar */}
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">
                  {t('search.resultsCount', { count: sortedCars.length })}
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input w-44"
                >
                  <option value="newest">{t('search.newest')}</option>
                  <option value="priceLowToHigh">
                    {t('search.priceLowToHigh')}
                  </option>
                  <option value="priceHighToLow">
                    {t('search.priceHighToLow')}
                  </option>
                </select>
              </div>

              {/* Car Grid */}
              {sortedCars.length === 0 ? (
                <div className="card p-12 text-center">
                  <p className="text-gray-600">{t('search.noResults')}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {sortedCars.map((car) => (
                    <Link
                      key={car.id}
                      href={`/cars/${car.id}`}
                      className="card overflow-hidden group"
                    >
                      <div className="relative w-full h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-6xl group-hover:bg-gray-400 transition-colors">
                        {car.image}
                        {car.verified && (
                          <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            ✓ Verified
                          </div>
                        )}
                      </div>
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
                        <button className="w-full btn btn-secondary text-sm">
                          View Details
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
