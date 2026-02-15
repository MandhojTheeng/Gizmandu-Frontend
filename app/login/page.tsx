/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState } from 'react';
import api from '../lib/api'; 
import { saveToken } from '../lib/auth';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/login', { email, password });
      saveToken(res.data.access_token);
      
      // Redirect to Admin Dashboard upon success
      router.push('/admin');
      router.refresh(); 
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="w-full max-w-md bg-white border border-gray-100 p-8 lg:p-12 shadow-sm rounded-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black tracking-tighter text-black mb-2">
            ADMIN LOGIN
          </h1>
          <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">
            Access Gizmandu Portal
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm"
              placeholder="admin@gizmandu.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm"
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-black text-white py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all hover:bg-gray-800 active:scale-95 ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => router.push('/')}
            className="text-xs text-gray-400 hover:text-black transition-colors uppercase font-bold tracking-tighter"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}