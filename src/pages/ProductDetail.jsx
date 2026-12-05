import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react'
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
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center pt-20">
        <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
        <Link to="/" className="text-neutral-500 underline hover:text-black dark:hover:text-white">Volver a la tienda</Link>
      </div>
    )
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image]
  const originalPrice = product.discount > 0 ? product.price / (1 - product.discount / 100) : product.price

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Volver a la tienda
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        
        {/* CARRUSEL DE IMÁGENES (Mobile First) */}
        <div className="space-y-4">
          <div className="relative aspect-square sm:aspect-[4/5] bg-neutral-100 dark:bg-[#2c2c2e] rounded-3xl overflow-hidden group">
            <img 
              src={images[currentImage]} 
              alt={product.name} 
              className="w-full h-full object-cover" 
            />
            
            {/* Flechas para móvil */}
            {images.length > 1 && (
              <div className="absolute inset-0 flex items-center justify-between p-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setCurrentImage(prev => (prev - 1 + images.length) % images.length)} className="w-10 h-10 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full text-black dark:text-white shadow-lg">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={() => setCurrentImage(prev => (prev + 1) % images.length)} className="w-10 h-10 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full text-black dark:text-white shadow-lg">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Miniaturas */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
              {images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setCurrentImage(idx)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${currentImage === idx ? 'border-black dark:border-white' : 'border-transparent opacity-60'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFORMACIÓN DEL PRODUCTO */}
        <div className="flex flex-col">
          <span className="text-sm font-bold text-orange-500 uppercase tracking-widest mb-2">{product.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">{product.name}</h1>
          
          <div className="flex items-end gap-3 mb-6">
            <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>
            {product.discount > 0 && (
              <p className="text-lg text-neutral-400 line-through mb-1">${originalPrice.toFixed(2)}</p>
            )}
          </div>
          
          <div className="text-neutral-600 dark:text-neutral-400 mb-8 whitespace-pre-wrap leading-relaxed text-sm sm:text-base">
            {product.description || "Sin descripción disponible."}
          </div>

          <div className="mb-8 p-4 bg-white dark:bg-[#2c2c2e] rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-green-500" />
            <div>
              <p className="text-sm font-bold">Garantía de calidad</p>
              <p className="text-xs text-neutral-500">Pago contra entrega o en tienda.</p>
            </div>
          </div>

          <button 
            onClick={() => addToCart(product)}
            disabled={product.stock <= 0}
            className="w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <ShoppingBag className="w-5 h-5" />
            {product.stock > 0 ? 'Añadir al carrito' : 'Agotado'}
          </button>
          
          <p className="text-center text-xs text-neutral-500 mt-3">
            {product.stock > 0 ? `${product.stock} unidades disponibles` : 'Sin stock'}
          </p>
        </div>
      </div>
    </div>
  )
}