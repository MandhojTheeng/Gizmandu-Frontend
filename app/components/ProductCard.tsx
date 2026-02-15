/* eslint-disable @next/next/no-img-element */

// We define the Product interface locally so it doesn't error out
interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  images?: { url: string }[];
  category?: { name: string };
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#fbfbfb]">
        <img
          src={product.images?.[0]?.url || 'https://via.placeholder.com/400x400?text=No+Image'}
          alt={product.name}
          className="h-full w-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Subtle Badge for Tech feel */}
        {product.stock > 0 ? (
          <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-gray-100 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-black">New Arrival</p>
          </div>
        ) : (
          <div className="absolute top-4 left-4 bg-red-50/80 backdrop-blur-md px-3 py-1 rounded-full border border-red-100 shadow-sm">
            <p className="text-[10px] font-black uppercase tracking-widest text-red-600">Sold Out</p>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col flex-grow text-left">
        <div className="mb-auto">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 mb-2">
            {product.category?.name || 'Standard Series'}
          </p>
          <h2 className="text-lg font-bold text-black leading-tight tracking-tighter mb-2 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h2>
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
            {product.description || "Premium high-performance hardware engineered for Gizmandu users."}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-6 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Price</span>
            <span className="text-xl font-black text-black font-mono">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>
          
          <button 
            className="bg-black text-white p-4 rounded-full hover:bg-blue-600 transition-all active:scale-90 shadow-lg disabled:bg-gray-200 disabled:cursor-not-allowed"
            disabled={product.stock <= 0}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}