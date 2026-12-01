import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { useStore } from '../context/useStore'
import { useCart } from '../context/useCart'

export default function ProductDetail() {
  const { id } = useParams()
  const { products } = useStore()
  const { addToCart } = useCart()
  
  const product = products.find((p) => p.id === Number(id))
  const [currentImage, setCurrentImage] = useState(0)

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl font-bold mb-6">Producto no encontrado</h1>
        <Link to="/" className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-lg font-medium">
          Volver a la tienda
        </Link>
      </div>
    )
  }

  // Obtenemos las imágenes (soporta tanto el nuevo array 'images' como el viejo 'image')
  const images = product.images && product.images.length > 0 ? product.images : [product.image]

  const nextImage = () => setCurrentImage(prev => (prev + 1) % images.length)
  const prevImage = () => setCurrentImage(prev => (prev - 1 + images.length) % images.length)

  const originalPrice = product.discount > 0 ? product.price / (1 - product.discount / 100) : product.price

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Volver a la tienda
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* CARRUSEL */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 rounded-2xl overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImage}
                src={images[currentImage]}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {images.length > 1 && (
              <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={prevImage} className="p-2 bg-white/80 dark:bg-black/80 rounded-full hover:bg-white dark:hover:bg-black transition-colors backdrop-blur-sm">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImage} className="p-2 bg-white/80 dark:bg-black/80 rounded-full hover:bg-white dark:hover:bg-black transition-colors backdrop-blur-sm">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            )}

            {images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setCurrentImage(idx)}
                    className={`h-2 rounded-full transition-all ${currentImage === idx ? 'bg-white w-6' : 'bg-white/50 w-2'}`}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* MINIATURAS */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`flex-shrink-0 w-20 h-24 rounded-lg overflow-hidden border-2 transition-all ${currentImage === idx ? 'border-black dark:border-white' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} alt={`miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFORMACIÓN */}
        <div className="flex flex-col justify-center">
          <p className="text-sm text-neutral-500 uppercase tracking-widest mb-2">{product.category}</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{product.name}</h1>
          
          <div className="flex items-end gap-3 mb-8">
            <p className="text-3xl font-semibold">${product.price.toFixed(2)}</p>
            {product.discount > 0 && (
              <p className="text-lg text-neutral-400 line-through mb-1">${originalPrice.toFixed(2)}</p>
            )}
          </div>
          
          <div className="text-neutral-600 dark:text-neutral-400 mb-8 whitespace-pre-wrap leading-relaxed">
            {product.description || "Sin descripción disponible."}
          </div>

          <div className="mb-8">
            <p className="text-sm font-medium mb-2">Disponibilidad:</p>
            <span className={`px-3 py-1 text-sm font-bold rounded-md ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {product.stock > 0 ? `${product.stock} unidades en stock` : 'Agotado'}
            </span>
          </div>

          <button 
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
            className="flex items-center justify-center gap-2 w-full py-4 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-lg font-bold hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingBag className="w-5 h-5" />
            {product.stock > 0 ? 'Añadir al carrito' : 'Producto Agotado'}
          </button>
        </div>
      </div>
    </div>
  )
}