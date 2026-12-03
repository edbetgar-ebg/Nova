import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useCart } from '../context/useCart'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const coverImage = product.images?.[0] || product.image || 'https://via.placeholder.com/300'
  const originalPrice = product.discount > 0 ? product.price / (1 - product.discount / 100) : product.price

  return (
    <Link to={`/product/${product.id}`} className="block group h-full w-full">
      <div className="relative flex flex-col h-full bg-white/70 dark:bg-[#2c2c2e] backdrop-blur-md border border-white/40 dark:border-neutral-700/50 rounded-[2rem] p-5 shadow-sm hover:shadow-xl dark:hover:shadow-black/50 transition-all duration-1000 ease-in-out hover:-translate-y-1.5 cursor-pointer overflow-hidden">
        
        <div className="relative w-full aspect-square mb-4 rounded-2xl overflow-hidden flex items-center justify-center bg-neutral-100/50 dark:bg-neutral-800/50">
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              -{product.discount}%
            </span>
          )}
          <img 
            src={coverImage} 
            alt={product.name} 
            className="w-[85%] h-[85%] object-contain group-hover:scale-110 transition-transform duration-1000 ease-in-out"
          />
        </div>
        
        <div className="flex flex-col flex-grow px-2">
          <span className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-1">
            {product.category}
          </span>
          <h3 className="text-lg font-bold mb-2 line-clamp-2">
            {product.name}
          </h3>
          
          <div className="mt-auto flex items-end justify-between">
            <div>
              {product.discount > 0 ? (
                <div className="flex flex-col">
                  <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
                  <span className="text-sm text-neutral-400 line-through">${originalPrice.toFixed(2)}</span>
                </div>
              ) : (
                <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
              )}
            </div>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-200/80 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-500"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}