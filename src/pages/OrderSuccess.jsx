import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'

export default function OrderSuccess() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      <CheckCircle2 className="w-24 h-24 text-green-500 mb-8" />
      <h1 className="text-4xl font-bold mb-4">¡Pedido Enviado!</h1>
      <p className="text-lg text-neutral-500 mb-8 max-w-md">
        Hemos recibido tu solicitud. Nos pondremos en contacto contigo por WhatsApp o teléfono para confirmar los detalles de la entrega.
      </p>
      <Link 
        to="/" 
        className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-bold hover:opacity-80 transition-opacity"
      >
        Volver a la tienda
      </Link>
    </div>
  )
}