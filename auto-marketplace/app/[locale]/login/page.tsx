'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import { useApp } from '@/src/lib/context';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'buyer' | 'seller' | 'admin'>('buyer');
  const router = useRouter();
  const params = useParams();
  const locale = (params as { locale?: string })?.locale || 'en';

  const { setUser } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const currentUser = {
      id: String(Date.now()),
      name: name || email.split('@')[0],
      email,
      phone: '000-000-000',
      createdAt: new Date().toISOString(),
      verified: true,
      role,
    };

    setUser(currentUser);

    alert(`Welcome! You are logged in as ${role}.`);

    if (role === 'admin') {
      router.push(`/${locale}/admin`);
    } else {
      router.push(`/${locale}/dashboard`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="card p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-gray-600">
                {isLogin
                  ? 'Sign in to manage your listings'
                  : 'Join AutoMarket to buy or sell cars'}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
<div>
                <label className="block font-medium text-sm mb-2">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'buyer' | 'seller' | 'admin')}
                  className="input"
                >
                  <option value="buyer">Buyer (Client)</option>
                  <option value="seller">Seller</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {!isLogin && (
                <div>
                  <label className="block font-medium text-sm mb-2">Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                    placeholder="John Doe"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block font-medium text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block font-medium text-sm mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>

              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>Remember me</span>
                  </label>
                  <Link href="#" className="text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </Link>
                </div>
              )}

              <button type="submit" className="btn btn-primary w-full mt-6">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-2 gap-3">
              <button className="btn btn-outline flex items-center justify-center gap-2">
                <span>🍎</span>
                <span>Apple</span>
              </button>
              <button className="btn btn-outline flex items-center justify-center gap-2">
                <span>🔵</span>
                <span>Google</span>
              </button>
            </div>

            {/* Toggle */}
            <p className="text-center mt-6 text-sm text-gray-600">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>

          {/* Extra Info */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-900">
              <strong>Demo:</strong> Use any email and password to continue.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
