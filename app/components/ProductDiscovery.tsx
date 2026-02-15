/* eslint-disable @typescript-eslint/no-explicit-any */
import ProductCard from './ProductCard';
import Link from 'next/link';

export default function ProductDiscovery({ products }: { products: any[] }) {
  return (
    <section className="bg-[#fbfbfb] py-24 lg:py-40 rounded-[3rem] lg:rounded-[6rem]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-24 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
              In Stock<span className="text-blue-600">.</span>
            </h2>
            <p className="text-gray-500 font-medium text-lg lg:text-xl">
              Hardware engineered to withstand the demands of the modern digital life.
            </p>
          </div>
          <Link href="/products" className="text-xs font-black uppercase tracking-widest border-b-2 border-black pb-1">
            View All Gear
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-gray-100 shadow-inner">
            <p className="text-gray-400 font-black uppercase tracking-[0.3em] text-xs">
              Warehouse Connection Idle... No Gear Found.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}