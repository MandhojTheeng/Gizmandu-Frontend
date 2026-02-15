/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import api from '../../lib/api';
import Link from 'next/link';

// Matching your Prisma schema types
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  category?: { name: string };
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // The Fetch function: This ensures frontend data matches backend data
  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      // Calling your NestJS GET /products endpoint
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err: any) {
      setError('Failed to sync with backend. Check if NestJS is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f7] pb-20 pt-4">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Live Inventory</span>
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-black uppercase">
              Products
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchProducts}
              disabled={loading}
              className="p-3 bg-white border border-gray-200 rounded-full hover:shadow-md transition-all active:scale-95 disabled:opacity-50"
              title="Refresh Sync"
            >
              <svg 
                className={`w-5 h-5 text-black ${loading ? 'animate-spin' : ''}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <Link 
              href="/admin/products/new"
              className="bg-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all shadow-lg active:scale-95"
            >
              + Create New Product
            </Link>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-bold">
            {error}
          </div>
        )}

        {/* --- DESKTOP TABLE VIEW --- */}
        <div className="hidden md:block bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Item Details</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Category</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Pricing</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Inventory</th>
                <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/80 transition-colors group">
                  <td className="px-8 py-6 font-bold text-black text-sm">{product.name}</td>
                  <td className="px-8 py-6 text-xs font-bold uppercase tracking-wider text-gray-400">
                    {product.category?.name || 'Standard'}
                  </td>
                  <td className="px-8 py-6 font-mono font-bold text-gray-900">${product.price.toFixed(2)}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                      <div className={`h-1.5 w-1.5 rounded-full ${product.stock > 5 ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                      <span className="text-[11px] font-bold text-gray-600 uppercase tracking-tighter">
                        {product.stock} Units
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="px-4 py-1 border border-gray-200 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:border-black group-hover:text-black transition-all">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- MOBILE CARD VIEW --- */}
        <div className="md:hidden space-y-4">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm active:scale-[0.98] transition-transform">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-black text-lg text-black tracking-tighter uppercase">{product.name}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {product.category?.name || 'Standard'}
                  </p>
                </div>
                <span className="font-mono font-bold text-black">${product.price}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                  Stock: {product.stock}
                </span>
                <button className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">
                  Manage Item →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!loading && products.length === 0 && (
          <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-100 mt-4">
            <div className="mb-4 flex justify-center">
               <svg className="w-12 h-12 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
               </svg>
            </div>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">No products connected to backend</p>
          </div>
        )}
      </div>
    </div>
  );
}