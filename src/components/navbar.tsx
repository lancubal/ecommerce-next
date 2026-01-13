import Link from "next/link";
import { ShoppingBag, Search, Menu } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-black text-white p-1.5 rounded-lg">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">NextStore</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">
              All Products
            </Link>
            <Link href="/?category=Apparel" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">
              Apparel
            </Link>
            <Link href="/?category=Electronics" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">
              Electronics
            </Link>
            <Link href="/?category=Accessories" className="text-sm font-medium text-gray-700 hover:text-black transition-colors">
              Accessories
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Search className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors md:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden md:block">
               <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                 Cart (0)
               </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
