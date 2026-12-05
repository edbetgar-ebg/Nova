import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react'
import { useCart } from '../context/useCart'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center pt-20">
        <h1 className="text-2xl sm:text-4xl font-bold mb-4">Tu carrito está vacío</h1>
        <p className="text-neutral-500 mb-8">Parece que aún no has añadido nada.</p>
        <Link to="/" className="inline-block bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-full font-medium hover:opacity-80 transition-opacity">
          Explorar productos
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="text-2xl sm:text-3xl font-bold mb-8">Tu Carrito</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Lista de productos */}
        <div className="flex-grow space-y-4 sm:space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 bg-white dark:bg-[#2c2c2e] rounded-2xl border border-neutral-200 dark:border-neutral-800">
              
              {/* Imagen (Redondeada y proporcionada) */}
              <div className="w-20 h-24 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img src={item.images?.[0] || item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              {/* Detalles */}
              <div className="flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-sm sm:text-lg font-bold line-clamp-2">{item.name}</h3>
                    <p className="text-xs text-neutral-500 mt-1">{item.category}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="p-1 text-neutral-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
                
                <div className="mt-auto flex items-end justify-between pt-3">
                  {/* Controles de cantidad más grandes para móvil */}
                  <div className="flex items-center gap-3 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-full">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow-sm disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow-sm"
                    >
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                  </div>
                  
                  {/* Precio */}
                  <p className="text-sm sm:text-lg font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen de compra */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white dark:bg-[#2c2c2e] p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Resumen de compra</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm text-neutral-500">
                <span>Subtotal</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-500">
                <span>Envío</span>
                <span>A coordinar</span>
              </div>
              <div className="pt-3 border-t border-neutral-200 dark:border-neutral-700 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')} 
              className="w-full flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold hover:opacity-90 transition-opacity"
            >
              Proceder al pago
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}