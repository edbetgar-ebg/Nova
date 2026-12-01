import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  
  // Tomamos la primera imagen del array, o la propiedad 'image' por compatibilidad
  const coverImage = product.images && product.images.length > 0 
  ? product.images[0] 
  : (product.image || 'https://via.placeholder.com/300');

  const originalPrice = product.discount > 0 
    ? product.price / (1 - product.discount / 100) 
    : product.price

  return (
    <Link to={`/product/${product.id}`} className="block group">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative flex flex-col h-full"
      >
        <div className="aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 rounded-xl overflow-hidden mb-4 relative">
          {product.discount > 0 && (
            <span className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              -{product.discount}% OFF
            </span>
          )}
          
          <img 
            src={coverImage} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-medium text-lg">{product.name}</h3>
          <div className="text-right">
            {product.discount > 0 ? (
              <>
                <span className="block font-bold text-green-600 dark:text-green-400">${product.price.toFixed(2)}</span>
                <span className="text-xs text-neutral-400 line-through">${originalPrice.toFixed(2)}</span>
              </>
            ) : (
              <span className="font-semibold">${product.price.toFixed(2)}</span>
            )}
          </div>
        </div>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">{product.category}</p>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
          }}
          className="w-full py-3 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-lg text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors mt-auto"
        >
          Añadir al carrito
        </button>
      </motion.div>
    </Link>
  )
}