import { Product } from "@/lib/cms";
import { createCheckoutSession } from "@/actions/checkout";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white flex flex-col h-full">
      <Link href={`/product/${product.id}`} className="block relative h-64 bg-gray-100 overflow-hidden">
         <Image 
            src={product.image} 
            alt={product.name} 
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
         />
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-bold text-lg leading-tight text-gray-900 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mt-2 flex-grow line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <span className="font-bold text-xl text-gray-900">${(product.price / 100).toFixed(2)}</span>
          <form action={createCheckoutSession}>
             <input type="hidden" name="productId" value={product.id} />
             <button type="submit" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
               Buy Now
             </button>
          </form>
        </div>
      </div>
    </div>
  )
}
