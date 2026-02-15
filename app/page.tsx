/* eslint-disable @typescript-eslint/no-explicit-any */
import api from './lib/api';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import CategoryQuickBrowse from './components/CategoryQuickBrowse';
import SourcingCTA from './components/SourcingCTA';
import ProductDiscovery from './components/ProductDiscovery';
import FooterSection from './components/FooterSection';

export const revalidate = 0; 

export default async function HomePage() {
  let products = [];
  try {
    const res = await api.get('/products');
    products = res.data;
  } catch (error) {
    console.error("Backend connection failed:", error);
  }

  return (
    <div className="bg-white min-h-screen">
      <Hero />
      <CategoryQuickBrowse />
      <BentoGrid />
      <SourcingCTA />
      {/* Passing backend data to the Discovery component */}
      <ProductDiscovery products={products} />
      <FooterSection />
    </div>
  );
}