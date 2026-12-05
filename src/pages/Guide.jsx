import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Guide() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Volver a la tienda
      </Link>

      <h1 className="text-4xl font-bold mb-8">Guía de Funcionamiento</h1>
      
      <div className="space-y-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
        <p>
          Bienvenido a <strong>NOVA Store</strong>. Para ofrecerte los mejores precios y una experiencia más personalizada, nuestra tienda funciona como un <strong>catálogo digital con gestión de pedidos directa</strong>, no como un e-commerce tradicional.
        </p>

        <h2 className="text-2xl font-bold text-black dark:text-white pt-4">¿Cómo funciona?</h2>
        
        <div className="space-y-4">
          <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
            <h3 className="font-bold text-lg mb-2">1. Selecciona tus productos</h3>
            <p className="text-sm">Navega por nuestro catálogo, añade productos al carrito y revisa el total. No se realizará ningún cobro en línea.</p>
          </div>
          
          <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
            <h3 className="font-bold text-lg mb-2">2. Completa tus datos</h3>
            <p className="text-sm">Al finalizar, llena el formulario con tu nombre, teléfono y dirección (si aplica). Esto nos permite enviarte el pedido a través de nuestro sistema de gestión.</p>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-900 p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800">
            <h3 className="font-bold text-lg mb-2">3. Confirmación manual</h3>
            <p className="text-sm">A diferencia de otras tiendas, tu pedido no se cobra automáticamente. Nuestro equipo recibe la orden, verifica el stock y se comunica contigo por WhatsApp o llamada para confirmar la entrega y coordinar el pago.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-black dark:text-white pt-6">Métodos de Pago</h2>
        <p>
          El pago se realiza <strong>contra entrega</strong> o en nuestra tienda física. No solicitamos tarjetas de crédito ni pagos por adelantado en esta plataforma.
        </p>
      </div>
    </div>
  )
}