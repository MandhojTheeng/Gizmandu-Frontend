'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../lib/api';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([]);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: ''
  });

  // Fetch categories on mount to populate the dropdown
  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error("Error fetching categories:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Ensure numeric values are sent as numbers to NestJS/Prisma
      const payload = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        categoryId: parseInt(formData.categoryId)
      };

      await api.post('/products', payload);
      router.push('/admin/products');
      router.refresh(); // Ensures the product list is updated
    } catch (error) {
      alert("Failed to create product. Check if all fields are correct.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Breadcrumb / Back */}
        <button 
          onClick={() => router.back()}
          className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black mb-6 transition-colors"
        >
          ← Back to Inventory
        </button>

        <div className="bg-white border border-gray-100 rounded-3xl p-8 lg:p-12 shadow-sm">
          <header className="mb-10">
            <h1 className="text-3xl font-black tracking-tighter text-black uppercase">
              Add New Gear
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
              Syncing to Gizmandu Global Database
            </p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Product Name */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
                Product Name
              </label>
              <input
                required
                type="text"
                placeholder="e.g. PowerCore 20K"
                className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm font-medium"
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
                Description
              </label>
              <textarea
                rows={3}
                placeholder="Brief details about the product..."
                className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm font-medium resize-none"
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Price */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
                  Price (USD)
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm font-mono font-bold"
                  onChange={(e) => setFormData({...formData, price: e.target.value})}
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
                  Initial Stock
                </label>
                <input
                  required
                  type="number"
                  placeholder="0"
                  className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm font-mono font-bold"
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div>
              <label className="block text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
                Collection / Category
              </label>
              <select
                required
                className="w-full border-b-2 border-gray-100 py-3 focus:border-black outline-none transition-colors text-sm font-bold bg-transparent appearance-none"
                onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
              >
                <option value="">Select a Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-gray-800 transition-all active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Transmitting Data...' : 'Publish Product'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}