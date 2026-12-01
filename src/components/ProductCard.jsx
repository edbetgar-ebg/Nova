import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react' // Icono de flecha para el botón
import { useCart } from '../context/useCart'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  
  // Lógica de imagen y precio
  const coverImage = product.images && product.images.length > 0 
    ? product.images[0] 
    : (product.image || 'https://via.placeholder.com/300');
    
  const originalPrice = product.discount > 0 
    ? product.price / (1 - product.discount / 100) 
    : product.price

  return (
    <Link to={`/product/${product.id}`} className="block group h-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        // Efecto de elevación al pasar el mouse (hover:-translate-y-2)
        className="relative flex flex-col h-full bg-white dark:bg-neutral-900 rounded-[2rem] p-6 shadow-sm hover:shadow-xl border border-transparent dark:border-neutral-800 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
      >
        
        {/* Contenedor de la Imagen con Zoom */}
        <div className="relative w-full aspect-square mb-6 flex items-center justify-center overflow-hidden">
          {/* Etiqueta de Descuento (si tiene) */}
          {product.discount > 0 && (
            <span className="absolute top-0 left-0 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              -{product.discount}%
            </span>
          )}
          
          <img 
            src={coverImage} 
            alt={product.name} 
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
          />
        </div>
        
        {/* Información del Producto */}
        <div className="flex flex-col flex-grow">
          {/* Pequeño texto superior (opcional, como el "Free engraving" de la imagen) */}
          <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider mb-1">
            {product.category}
          </span>
          
          <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2 line-clamp-2">
            {product.name}
          </h3>
          
          <div className="mt-auto flex items-end justify-between">
            <div>
              {product.discount > 0 ? (
                <div className="flex flex-col">
                  <span className="text-lg font-bold text-neutral-900 dark:text-white">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-neutral-400 line-through">
                    ${originalPrice.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="text-lg font-bold text-neutral-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Botón circular de flecha */}
            <button 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(product);
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300"
              title="Añadir al carrito"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}