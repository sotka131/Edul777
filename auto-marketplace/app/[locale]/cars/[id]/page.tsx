'use client';

import { useLocale } from 'next-intl';
import { useTranslations } from '@/src/lib/translations';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function CarDetailsPage({ params }: { params: { id: string } }) {
  const t = useTranslations();
  const locale = useLocale();

  // Mock car data
  const car = {
    id: 1,
    brand: 'BMW',
    model: 'X5',
    year: 2021,
    price: 58500,
    mileage: 24000,
    fuel: 'Diesel',
    transmission: 'Automatic',
    drivetrain: 'All-Wheel Drive',
    bodyType: 'SUV',
    location: 'Los Angeles, CA',
    image: '🚙',
    verified: true,
    seller: {
      name: 'Premium Auto Dealership',
      verified: true,
      rating: 4.8,
      reviews: 342,
      phone: '+1 (555) 123-4567',
      email: 'sales@premiumauto.com',
      responseTime: '< 1 hour',
    },
    specs: {
      vin: 'WBA5R5C58LG123456',
      mileage: 24000,
      exterior: 'Pearl White',
      interior: 'Black Leather',
      color: 'White',
      doors: 4,
    },
    features: [
      'Leather Seats',
      'Panoramic Sunroof',
      'Climate Control',
      'Heated Seats',
      'Navigation System',
      'Bluetooth',
      'Apple CarPlay',
      'Parking Sensors',
      'Cruise Control',
      'Rain-Sensing Wipers',
    ],
    condition: 'Excellent',
    history: {
      previousOwners: 1,
      serviceHistory: 'Full Service History',
      title: 'Clean Title',
      accidents: 'No Reported Accidents',
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
            <Link href={`/${locale}`} className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link href={`/${locale}/search`} className="hover:text-gray-700">Search</Link>
            <span>/</span>
            <span className="text-gray-900">
              {car.brand} {car.model}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="card mb-8 p-0 overflow-hidden">
                <div className="w-full h-96 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-9xl">
                  {car.image}
                </div>
                <div className="grid grid-cols-4 gap-2 p-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-20 bg-gray-200 rounded flex items-center justify-center cursor-pointer hover:bg-gray-300 text-4xl"
                    >
                      {car.image}
                    </div>
                  ))}
                </div>
              </div>

              {/* Title & Price */}
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">
                  {car.year} {car.brand} {car.model}
                </h1>
                <p className="text-gray-500 text-lg mb-4">{car.location}</p>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-4xl font-bold text-blue-600">
                    ${car.price.toLocaleString()}
                  </span>
                  {car.verified && (
                    <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-medium">
                      ✓ Verified & Inspected
                    </span>
                  )}
                </div>
              </div>

              {/* Key Specs */}
              <div className="card p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">{t('carDetails.specs')}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">Mileage</p>
                    <p className="font-bold">{car.mileage.toLocaleString()} mi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">Fuel</p>
                    <p className="font-bold">{car.fuel}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">Transmission</p>
                    <p className="font-bold">{car.transmission}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 text-sm mb-2">Drive Train</p>
                    <p className="font-bold">{car.drivetrain}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="card p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">{t('carDetails.features')}</h2>
                <div className="grid grid-cols-2 gap-3">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-green-600 font-bold">✓</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Vehicle History */}
              <div className="card p-6 mb-8">
                <h2 className="text-2xl font-bold mb-4">{t('carDetails.history')}</h2>
                <div className="space-y-3">
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-gray-600">Previous Owners</span>
                    <span className="font-bold">{car.history.previousOwners}</span>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-gray-600">Service History</span>
                    <span className="font-bold">{car.history.serviceHistory}</span>
                  </div>
                  <div className="flex justify-between border-b pb-3">
                    <span className="text-gray-600">Title Status</span>
                    <span className="font-bold">{car.history.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Accidents</span>
                    <span className="font-bold text-green-600">{car.history.accidents}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Seller Card */}
              <div className="card p-6 mb-6 sticky top-20">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl">
                    🏢
                  </div>
                  <h3 className="font-bold text-lg">{car.seller.name}</h3>
                  {car.seller.verified && (
                    <p className="text-green-600 text-sm font-medium">✓ Verified</p>
                  )}
                  <p className="text-yellow-500 text-sm mt-2">
                    ★ {car.seller.rating} ({car.seller.reviews} reviews)
                  </p>
                </div>

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex items-center gap-2">
                    <span>📞</span>
                    <span className="font-mono">{car.seller.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✉️</span>
                    <span className="truncate">{car.seller.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⚡</span>
                    <span>Replies {car.seller.responseTime}</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-3">
                  <button className="w-full btn btn-primary">
                    {t('carDetails.messageSeller')}
                  </button>
                  <button className="w-full btn btn-outline">
                    {t('carDetails.callSeller')}
                  </button>
                  <button className="w-full btn btn-outline">
                    {t('carDetails.bookInspection')}
                  </button>
                  <button className="w-full btn btn-secondary">
                    {t('carDetails.saveListing')} ❤️
                  </button>
                </div>
              </div>

              {/* Financing */}
              <div className="card p-6">
                <h3 className="font-bold text-lg mb-4">Financing Options</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600">Monthly Payment</p>
                    <p className="text-2xl font-bold">$1,250</p>
                    <p className="text-gray-500">at 6.5% for 60 months</p>
                  </div>
                  <button className="w-full btn btn-secondary">
                    Get Pre-Approved
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Similar Cars */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8">Similar Cars</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Link key={i} href={`/${locale}/cars/${i}`} className="card overflow-hidden">
                  <div className="w-full h-32 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-5xl">
                    🚙
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold">BMW X5 {2021 + i}</h3>
                    <p className="text-blue-600 font-bold mt-2">
                      ${58500 + i * 5000}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
