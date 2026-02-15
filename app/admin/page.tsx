'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logout } from '../lib/auth';

export default function AdminDashboard() {
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-black">
              ADMIN CONTROL CENTER
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
              Managing Gizmandu Infrastructure
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-6 py-2 border-2 border-black text-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all rounded-full self-start"
          >
            Logout
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Action Card: Products */}
          <Link href="/admin/products" className="group">
            <div className="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-colors">
                  <svg className="w-6 h-6 text-black group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black mb-2 tracking-tight">Manage Products</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Add, edit, or remove inventory from the store.
                </p>
              </div>
              <div className="mt-8 text-black font-bold text-xs uppercase tracking-widest flex items-center group-hover:gap-2 transition-all">
                Enter →
              </div>
            </div>
          </Link>

          {/* Action Card: Categories */}
          <Link href="/admin/categories" className="group">
            <div className="bg-white p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black transition-colors">
                  <svg className="w-6 h-6 text-black group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-black mb-2 tracking-tight">Manage Categories</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Organize your gear into logical collections.
                </p>
              </div>
              <div className="mt-8 text-black font-bold text-xs uppercase tracking-widest flex items-center group-hover:gap-2 transition-all">
                Enter →
              </div>
            </div>
          </Link>

          {/* Status Card: Backend Sync */}
          <div className="bg-black p-8 rounded-2xl shadow-lg flex flex-col justify-between text-white">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">System Status</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Backend Synced</h3>
              <p className="text-sm text-gray-400">
                Connected to <span className="text-white italic">localhost:3000</span>
              </p>
            </div>
            <div className="mt-8 text-[10px] text-gray-500 font-mono">
              VER: 1.0.4-STABLE
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}