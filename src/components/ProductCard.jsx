import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useCart } from '../context/useCart'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const coverImage = product.images?.[0] || product.image || 'https://via.placeholder.com/300'
  const originalPrice = product.discount > 0 ? product.price / (1 - product.discount / 100) : product.price

  return (
    <Link to={`/product/${product.id}`} className="block group h-full">
      <div className="flex flex-col h-full bg-white dark:bg-[#2c2c2e] rounded-2xl p-3 sm:p-4 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
        
        {/* Imagen con proporcion 1:1 */}
        <div className="relative w-full aspect-square mb-3 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800/50">
          {product.discount > 0 && (
            <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
              -{product.discount}%
            </span>
          )}
          
          {/* 👇 AQUÍ ESTÁ EL CAMBIO: w-full h-full object-cover 👇 */}
          <img 
            src={coverImage} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
        
        {/* Info */}
        <div className="flex flex-col flex-grow">
          <span className="text-[10px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-1">
            {product.category}
          </span>
          <h3 className="text-sm sm:text-base font-medium text-neutral-900 dark:text-white mb-2 line-clamp-2 leading-snug">
            {product.name}
          </h3>
          
          <div className="mt-auto flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.discount > 0 && (
                <span className="text-[10px] sm:text-xs text-neutral-400 line-through">
                  ${originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            
            <button 
              onClick={(e) => { e.preventDefault(); addToCart(product); }}
              className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}