'use client';

import { useTranslations } from '@/src/lib/translations';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function ProfilePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold mb-8">My Profile</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="card p-6 text-center sticky top-20">
                <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl">
                  👤
                </div>
                <h2 className="text-2xl font-bold mb-1">John Doe</h2>
                <p className="text-gray-600 mb-4">Verified Buyer</p>
                <p className="text-sm text-gray-500 mb-4">
                  Member since March 2024
                </p>

                <div className="flex gap-2 mb-6">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    ✓ Email Verified
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                    ✓ Phone Verified
                  </span>
                </div>

                <button className="w-full btn btn-outline mb-2">
                  Edit Profile
                </button>
                <button className="w-full btn btn-secondary">
                  Logout
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Personal Information */}
              <div className="card p-6">
                <h3 className="text-2xl font-bold mb-6">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-600 text-sm">Email</label>
                    <p className="font-medium text-lg">john.doe@email.com</p>
                  </div>
                  <div>
                    <label className="text-gray-600 text-sm">Phone</label>
                    <p className="font-medium text-lg">+1 (555) 123-4567</p>
                  </div>
                  <div>
                    <label className="text-gray-600 text-sm">Location</label>
                    <p className="font-medium text-lg">Los Angeles, CA</p>
                  </div>
                </div>
              </div>

              {/* Activity */}
              <div className="card p-6">
                <h3 className="text-2xl font-bold mb-6">Activity</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-gray-600">Cars Viewed</span>
                    <span className="font-bold text-lg">24</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-gray-600">Cars Saved</span>
                    <span className="font-bold text-lg">8</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3">
                    <span className="text-gray-600">Inquiries Sent</span>
                    <span className="font-bold text-lg">5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Cars Purchased</span>
                    <span className="font-bold text-lg">2</span>
                  </div>
                </div>
              </div>

              {/* Preferences */}
              <div className="card p-6">
                <h3 className="text-2xl font-bold mb-6">Preferences</h3>
                <div className="space-y-4">
                  <label className="flex items-center justify-between">
                    <span>Email Notifications</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5" />
                  </label>
                  <label className="flex items-center justify-between">
                    <span>SMS Updates</span>
                    <input type="checkbox" className="w-5 h-5" />
                  </label>
                  <label className="flex items-center justify-between">
                    <span>Marketing Emails</span>
                    <input type="checkbox" className="w-5 h-5" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
