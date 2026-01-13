import { Suspense } from 'react';
import { ProductList, ProductListSkeleton } from '@/components/product-list';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function Home({ searchParams }: { searchParams: Promise<{ success?: string, canceled?: string, category?: string }> }) {
  const { success, canceled, category } = await searchParams;
  const isSuccess = success === 'true';
  const isCanceled = canceled === 'true';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      {!category && (
        <section className="relative bg-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex flex-col items-center text-center">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-sm font-semibold mb-6 backdrop-blur-sm">
              New Collection 2026
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
              Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Commerce</span>
            </h1>
            <p className="max-w-2xl text-xl text-gray-300 mb-10">
              Experience the next generation of online shopping. Ultra-fast, headless, and powered by the latest web technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link 
                href="/?category=Apparel" 
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="https://github.com/vercel/next.js" 
                target="_blank"
                className="bg-gray-800/50 backdrop-blur-sm text-white border border-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700/50 transition-colors"
              >
                View Source
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Notifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {isSuccess && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800 flex items-center gap-2">
            Payment Successful! Thank you for your purchase.
          </div>
        )}
        {isCanceled && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 flex items-center gap-2">
            Payment Canceled.
          </div>
        )}
      </div>

      {/* Products Section */}
      <section id="products" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex items-center justify-between mb-12">
           <h2 className="text-3xl font-bold text-gray-900">
             {category ? `${category} Collection` : 'Trending Now'}
           </h2>
           {!category && (
             <Link href="/?category=All" className="text-blue-600 font-medium hover:underline flex items-center gap-1">
               View All <ArrowRight className="w-4 h-4" />
             </Link>
           )}
           {category && (
             <Link href="/" className="text-gray-500 hover:text-gray-900 font-medium flex items-center gap-1">
               Clear Filter
             </Link>
           )}
        </div>
        
        <Suspense fallback={<ProductListSkeleton />}>
           <ProductList category={category === 'All' ? undefined : category} />
        </Suspense>
      </section>
      
      {/* Features Section */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                 <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 text-2xl font-bold">🚀</div>
                 <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
                 <p className="text-gray-500">Built on Next.js 14 App Router and React Server Components for zero-bundle-size static content.</p>
              </div>
              <div>
                 <div className="bg-purple-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600 text-2xl font-bold">💎</div>
                 <h3 className="text-xl font-bold mb-3">Premium Quality</h3>
                 <p className="text-gray-500">Curated products with high-resolution imagery and detailed specifications.</p>
              </div>
              <div>
                 <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-green-600 text-2xl font-bold">🛡️</div>
                 <h3 className="text-xl font-bold mb-3">Secure Payments</h3>
                 <p className="text-gray-500">Integrated with Stripe for secure, PCI-compliant transactions worldwide.</p>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
