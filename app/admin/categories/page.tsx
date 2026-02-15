/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useEffect, useState } from 'react';
import api from '../../lib/api';
import Link from 'next/link';

interface Category {
  id: number;
  name: string;
  _count?: {
    products: number;
  };
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory) return;
    setLoading(true);

    try {
      await api.post('/categories', { name: newCategory });
      setNewCategory('');
      fetchCategories(); // Refresh list to show new data immediately
    } catch (error) {
      alert("Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] pb-20 pt-4">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10">
          <Link href="/admin" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black mb-4 block transition-colors">
            ← Dashboard
          </Link>
          <h1 className="text-3xl font-black tracking-tighter text-black uppercase">
            Collections
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Quick Add Form */}
          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-24">
              <h2 className="text-xs font-black uppercase tracking-widest text-black mb-6">Create New</h2>
              <form onSubmit={handleAddCategory} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Category Name</label>
                  <input 
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="e.g., Charging"
                    className="w-full border-b-2 border-gray-100 py-2 focus:border-black outline-none transition-colors text-sm font-medium"
                  />
                </div>
                <button 
                  disabled={loading}
                  className="w-full bg-black text-white py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-all disabled:opacity-50"
                >
                  {loading ? 'Adding...' : 'Add Category'}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Categories List */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-gray-400 px-2 mb-4">Existing Collections ({categories.length})</h2>
            
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                className="bg-white px-6 py-4 rounded-2xl border border-gray-100 flex justify-between items-center group hover:border-black transition-all shadow-sm"
              >
                <div>
                  <h3 className="font-bold text-black text-sm uppercase tracking-tight">{cat.name}</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                    ID: #{cat.id}
                  </p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button className="text-[10px] font-black uppercase text-gray-300 hover:text-red-500 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {categories.length === 0 && (
              <div className="bg-white p-12 rounded-3xl border-2 border-dashed border-gray-100 text-center text-gray-300 text-xs font-bold uppercase tracking-widest">
                No Collections Found
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}