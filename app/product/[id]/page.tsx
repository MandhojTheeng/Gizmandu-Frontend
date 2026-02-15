/* eslint-disable @next/next/no-img-element */
import api from '../../lib/api';
import Link from 'next/link';

// Ensure fresh data on every visit
export const revalidate = 0;

interface ProductPageProps {
  params: { id: string };
}

interface Product {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category?: { name: string };
  images?: Array<{ url: string }>;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  let product: Product | null = null;

  try {
    const res = await api.get(`/products/${params.id}`);
    product = res.data;
  } catch (error) {
    console.error("Failed to fetch product details:", error);
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Product Not Found</h2>
        <Link href="/" className="text-blue-600 font-bold uppercase tracking-widest text-xs">← Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-12 py-10">
        
        {/* Breadcrumbs */}
        <nav className="mb-10">
          <Link href="/" className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors">
            Store / {product.category?.name || 'Accessories'} / {product.name}
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          
          {/* Left: Product Image */}
          <div className="bg-[#fbfbfb] rounded-[3rem] p-12 flex items-center justify-center border border-gray-50 overflow-hidden">
            <img
              src={product.images?.[0]?.url || 'https://via.placeholder.com/800x800?text=No+Image'}
              alt={product.name}
              className="w-full h-auto max-w-md object-contain hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <span className="inline-block bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                Gizmandu Series
              </span>
              <h1 className="text-4xl lg:text-6xl font-black text-black tracking-tighter leading-none mb-6 uppercase">
                {product.name}
              </h1>
              <p className="text-lg text-gray-500 font-medium leading-relaxed max-w-lg">
                {product.description || "The next evolution in high-performance digital hardware. Engineered for reliability and peak efficiency."}
              </p>
            </div>

            {/* Price & Stock Section */}
            <div className="border-y border-gray-100 py-8 mb-10">
              <div className="flex items-baseline space-x-4 mb-2">
                <span className="text-4xl font-black text-black font-mono">
                  ${Number(product.price).toFixed(2)}
                </span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest line-through">
                  ${(Number(product.price) * 1.2).toFixed(2)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2 mt-4">
                <div className={`h-2 w-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  {product.stock > 0 ? `${product.stock} Units Available in Warehouse` : 'Out of Stock'}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                disabled={product.stock <= 0}
                className="flex-1 bg-black text-white py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-blue-600 transition-all active:scale-95 disabled:bg-gray-200"
              >
                Add to Cart
              </button>
              <button className="flex-1 border-2 border-black text-black py-5 rounded-full text-xs font-black uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all active:scale-95">
                Buy It Now
              </button>
            </div>

            {/* Subtle Features List */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-gray-100 pt-10">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-black mb-2">Shipping</h4>
                <p className="text-xs text-gray-500">Express global delivery within 3-5 business days.</p>
              </div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-black mb-2">Warranty</h4>
                <p className="text-xs text-gray-500">18-month official Gizmandu limited warranty.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}