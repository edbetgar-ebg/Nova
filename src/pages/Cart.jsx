import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus } from 'lucide-react'
import { useCart } from '../context/useCart'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotal } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl font-bold mb-6">Tu carrito está vacío</h1>
        <Link to="/" className="inline-block bg-neutral-900 dark:bg-white text-white dark:text-black px-8 py-3 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors">
          Volver a la tienda
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-12">Tu Carrito</h1>
      
      <div className="space-y-6">
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 border-b border-neutral-200 dark:border-neutral-800 pb-6">
            <img src={item.image} alt={item.name} className="w-24 h-32 object-cover rounded-lg" />
            
            <div className="flex-grow text-center sm:text-left">
              <h3 className="font-medium text-lg">{item.name}</h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-sm">{item.category}</p>
              <p className="font-semibold mt-2">${item.price.toFixed(2)}</p>
            </div>

            <div className="flex items-center gap-3 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-lg">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="p-2 hover:bg-white dark:hover:bg-neutral-700 rounded-md transition-colors"
                disabled={item.quantity <= 1}
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold w-8 text-center">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="p-2 hover:bg-white dark:hover:bg-neutral-700 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button 
              onClick={() => removeFromCart(item.id)}
              className="text-neutral-400 hover:text-red-500 transition-colors p-2"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-neutral-50 dark:bg-neutral-900 p-8 rounded-2xl">
        <div className="flex justify-between items-center mb-6 text-xl">
          <span className="font-medium">Total</span>
          <span className="font-bold">${getTotal().toFixed(2)}</span>
        </div>
        <button 
          onClick={() => navigate('/checkout')} 
          className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-lg font-medium hover:opacity-80 transition-opacity"
        >
          Reservar Pedido
        </button>
      </div>
    </div>
  )
}