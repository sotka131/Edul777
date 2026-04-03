'use client';

import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-4">About AutoMarket</h1>
            <p className="text-xl text-gray-600">
              The trusted platform for buying and selling cars with confidence
            </p>
          </div>

          {/* Mission */}
          <div className="card p-8 mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-4">
              AutoMarket was founded with a simple mission: to make buying and selling cars
              safe, transparent, and efficient for everyone. We believe the car buying
              experience should be enjoyable, not stressful.
            </p>
            <p className="text-lg text-gray-700">
              Our platform brings together verified sellers and serious buyers, providing
              comprehensive vehicle information, secure transactions, and expert support at
              every step.
            </p>
          </div>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card p-6">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-bold mb-2">Trust</h3>
                <p className="text-gray-600">
                  We verify all users and inspect every vehicle to ensure a safe experience
                </p>
              </div>
              <div className="card p-6">
                <div className="text-4xl mb-4">💎</div>
                <h3 className="text-xl font-bold mb-2">Quality</h3>
                <p className="text-gray-600">
                  Premium user experience and attention to detail in every interaction
                </p>
              </div>
              <div className="card p-6">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-xl font-bold mb-2">Transparency</h3>
                <p className="text-gray-600">
                  Clear pricing, honest descriptions, and complete vehicle history
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold mb-2">50K+</p>
                <p>Active Listings</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">100K+</p>
                <p>User Community</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">$2B+</p>
                <p>Total Sales</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">24/7</p>
                <p>Customer Support</p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Sarah Johnson', role: 'CEO & Founder', icon: '👩‍💼' },
                { name: 'Michael Chen', role: 'CTO', icon: '👨‍💻' },
                { name: 'Emma Rodriguez', role: 'Head of Customer Support', icon: '👩‍💼' },
              ].map((member, i) => (
                <div key={i} className="card p-6 text-center">
                  <div className="text-6xl mb-4">{member.icon}</div>
                  <h3 className="text-lg font-bold">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="card p-8 bg-blue-50">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-gray-700 mb-6">
              Have questions? We'd love to hear from you. Contact us anytime.
            </p>
            <div className="space-y-3">
              <p>
                <strong>Email:</strong> support@automarket.com
              </p>
              <p>
                <strong>Phone:</strong> +1 (555) 123-4567
              </p>
              <p>
                <strong>Hours:</strong> Available 24/7
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
