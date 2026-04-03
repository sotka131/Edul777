'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import { useApp } from '@/src/lib/context';

interface PostItem {
  id: string;
  title: string;
  price: number;
  location: string;
  status: 'pending' | 'published';
}

export default function ClientPanelPage() {
  const { user } = useApp();
  const router = useRouter();
  const params = useParams();
  const locale = (params as { locale?: string })?.locale || 'en';

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [posts, setPosts] = useState<PostItem[]>([]);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-100">
        <Header />
        <main className="flex-1 flex items-center justify-center py-28 px-4">
          <div className="bg-white p-10 rounded-lg shadow">
            <h1 className="text-3xl font-bold mb-3">Login Required</h1>
            <p className="mb-5">Please login to post new listings from client panel.</p>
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

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!title || !price || !location) {
      return;
    }

    const newPost: PostItem = {
      id: `${Date.now()}`,
      title,
      price: Number(price),
      location,
      status: 'pending',
    };

    setPosts((prev) => [newPost, ...prev]);
    setTitle('');
    setPrice('');
    setLocation('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold mb-3">Client Panel</h1>
          <p className="text-gray-600 mb-6">
            Hello, {user.name}! Fill in this form to submit your own advertisement listing.
          </p>

          <div className="card p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Create Listing</h2>
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  className="input w-full"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="2020 Honda Civic"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price ($)</label>
                <input
                  type="number"
                  className="input w-full"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="25000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  className="input w-full"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Yerevan, Armenia"
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Submit Ad
              </button>
            </form>
          </div>

          <div className="card p-6">
            <h2 className="text-2xl font-semibold mb-4">Your Ads</h2>
            {posts.length === 0 ? (
              <p className="text-gray-600">No ads yet. Create your first ad.</p>
            ) : (
              <ul className="space-y-3">
                {posts.map((post) => (
                  <li key={post.id} className="border p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{post.title}</h3>
                        <p className="text-gray-600">{post.location}</p>
                      </div>
                      <span className="text-sm text-green-700 bg-green-100 px-2 py-1 rounded">
                        {post.status}
                      </span>
                    </div>
                    <p className="mt-2 font-semibold">${post.price.toLocaleString()}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
