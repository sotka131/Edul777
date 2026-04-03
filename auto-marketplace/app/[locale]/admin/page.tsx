'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import { useApp } from '@/src/lib/context';

const fakeUsers = [
  { id: 'u1', name: 'Anna', email: 'anna@auto.com', role: 'seller' },
  { id: 'u2', name: 'Dmitri', email: 'dmitri@auto.com', role: 'buyer' },
  { id: 'u3', name: 'Maria', email: 'maria@auto.com', role: 'seller' },
];

const fakeReports = [
  { id: 'r1', title: 'Spam listing', status: 'open' },
  { id: 'r2', title: 'Pricing violation', status: 'in review' },
];

export default function AdminPage() {
  const { user } = useApp();
  const router = useRouter();
  const params = useParams();
  const locale = (params as { locale?: string })?.locale || 'en';

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Header />
        <main className="flex-1 flex items-center justify-center py-28 px-4">
          <div className="bg-white shadow-lg rounded-lg p-10 text-center">
            <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
            <p className="text-gray-600 mb-6">You must be logged in as an admin to view this page.</p>
            <button
              onClick={() => router.push(`/${locale}/login`)}
              className="btn btn-primary"
            >
              Go to Login
            </button>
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
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold">Admin Panel</h1>
              <p className="text-sm text-gray-600">Manage users, listings and site settings.</p>
            </div>
            <Link href={`/${locale}/dashboard`} className="btn btn-outline">
              Seller Dashboard
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card p-5">
              <h3 className="text-lg font-semibold">Total Users</h3>
              <p className="text-3xl font-bold mt-2">{fakeUsers.length + 30}</p>
            </div>
            <div className="card p-5">
              <h3 className="text-lg font-semibold">Active Listings</h3>
              <p className="text-3xl font-bold mt-2">324</p>
            </div>
            <div className="card p-5">
              <h3 className="text-lg font-semibold">Open Reports</h3>
              <p className="text-3xl font-bold mt-2">{fakeReports.length}</p>
            </div>
          </div>

          <div className="card p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Recent User Accounts</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="py-3">Name</th>
                    <th className="py-3">Email</th>
                    <th className="py-3">Role</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {fakeUsers.map((u) => (
                    <tr key={u.id} className="border-b hover:bg-gray-50">
                      <td className="py-3">{u.name}</td>
                      <td className="py-3">{u.email}</td>
                      <td className="py-3 capitalize">{u.role}</td>
                      <td className="py-3">
                        <button className="text-blue-600 hover:text-blue-800">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-4">Pending Reports</h2>
            <ul className="space-y-2">
              {fakeReports.map((report) => (
                <li
                  key={report.id}
                  className="p-4 border rounded-lg flex justify-between items-center"
                >
                  <span>{report.title}</span>
                  <span className="text-sm px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">{report.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
