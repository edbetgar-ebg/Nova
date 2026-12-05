import { Link } from 'react-router-dom'
import { CheckCircle2, MessageCircle } from 'lucide-react'

export default function OrderSuccess() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center mb-6">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">¡Pedido Recibido!</h1>
      
      <p className="text-neutral-500 max-w-md mb-8 text-sm sm:text-base leading-relaxed">
        Hemos registrado tu solicitud. En breve, nuestro equipo se comunicará contigo por <strong>WhatsApp o llamada</strong> para confirmar la disponibilidad y coordinar la entrega.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Link 
          to="/" 
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-bold hover:opacity-80 transition-opacity text-center"
        >
          Volver a la tienda
        </Link>
        <a 
          href="https://wa.me/5354341857" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-3.5 rounded-full font-bold hover:bg-green-600 transition-colors"
        >
          <MessageCircle className="w-5 h-5" /> Contactar por WhatsApp
        </a>
      </div>
    </div>
  )
}