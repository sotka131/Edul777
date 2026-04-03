'use client';

import { useLocale } from 'next-intl';
import { useTranslations } from '@/src/lib/translations';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import { useApp } from '@/src/lib/context';

const mockListings = [
  {
    id: 1,
    brand: 'BMW',
    model: 'X5',
    year: 2021,
    price: 58500,
    views: 342,
    saves: 45,
    messages: 12,
    status: 'active',
  },
  {
    id: 2,
    brand: 'Mercedes-Benz',
    model: 'E-Class',
    year: 2020,
    price: 45600,
    views: 128,
    saves: 18,
    messages: 3,
    status: 'active',
  },
  {
    id: 3,
    brand: 'Tesla',
    model: 'Model Y',
    year: 2023,
    price: 62000,
    views: 521,
    saves: 87,
    messages: 28,
    status: 'sold',
  },
];

export default function DashboardPage() {
  const t = useTranslations('seller');
  const currentLocale = useLocale();
  const { user } = useApp();
  const params = useParams();
  const locale = (params as { locale?: string })?.locale || currentLocale || 'en';

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Header />
        <main className="flex-1 flex items-center justify-center py-28 px-4">
          <div className="bg-white p-10 rounded-lg shadow-lg text-center">
            <h1 className="text-3xl font-bold mb-3">Please log in</h1>
            <p className="text-gray-600 mb-5">You need an account to view your dashboard.</p>
            <Link href={`/${locale}/login`} className="btn btn-primary">
              Go to Login
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (user.role === 'admin') {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 py-14 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Admin dashboard</h1>
            <p className="text-gray-600 mb-6">Redirected info for admin with management links.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <Link
                href={`/${locale}/admin`}
                className="btn btn-primary"
              >
                Go to full Admin Panel
              </Link>
              <Link
                href={`/${locale}/client`}
                className="btn btn-outline"
              >
                View Client Panel
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (user.role === 'buyer') {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 py-14 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Client Dashboard</h1>
            <p className="text-gray-600 mb-6">Use the client panel to submit ads.</p>
            <Link href={`/${locale}/client`} className="btn btn-primary">
              Go to Client Panel
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">{t('dashboard')}</h1>
              <p className="text-gray-600">Welcome back! Manage your listings here.</p>
            </div>
            <Link href={`/${locale}/sell`} className="btn btn-primary">
              {t('newListing')}
            </Link>
          </div>

          {/* Performance Widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card p-6">
              <p className="text-gray-600 text-sm mb-2">{t('views')}</p>
              <p className="text-4xl font-bold text-blue-600">991</p>
              <p className="text-xs text-gray-500 mt-2">+12% this week</p>
            </div>
            <div className="card p-6">
              <p className="text-gray-600 text-sm mb-2">{t('saves')}</p>
              <p className="text-4xl font-bold text-green-600">150</p>
              <p className="text-xs text-gray-500 mt-2">+8% this week</p>
            </div>
            <div className="card p-6">
              <p className="text-gray-600 text-sm mb-2">{t('messages')}</p>
              <p className="text-4xl font-bold text-yellow-600">43</p>
              <p className="text-xs text-gray-500 mt-2">3 unread</p>
            </div>
            <div className="card p-6">
              <p className="text-gray-600 text-sm mb-2">{t('leads')}</p>
              <p className="text-4xl font-bold text-purple-600">12</p>
              <p className="text-xs text-gray-500 mt-2">Hot leads</p>
            </div>
          </div>

          {/* Active Listings */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">{t('myListings')}</h2>
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Vehicle
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Views
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Messages
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {mockListings.map((listing) => (
                      <tr key={listing.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <p className="font-medium">
                            {listing.year} {listing.brand} {listing.model}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-blue-600">
                            ${listing.price.toLocaleString()}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600">{listing.views}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-600">{listing.messages}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              listing.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {listing.status === 'active' ? 'Active' : 'Sold'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button className="text-sm text-blue-600 hover:text-blue-800">
                              {t('edit')}
                            </button>
                            <button className="text-sm text-gray-600 hover:text-gray-800">
                              {t('pause')}
                            </button>
                            <button className="text-sm text-purple-600 hover:text-purple-800">
                              {t('promote')}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Premium Upsell */}
          <div className="card p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold mb-2">Boost Your Listings</h3>
                <p className="text-gray-600">
                  Featured placement gets 3x more views. Promote your top cars today.
                </p>
              </div>
              <button className="btn btn-primary">Upgrade Now</button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
