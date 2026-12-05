import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Volver a la tienda
      </Link>

      <h1 className="text-4xl font-bold mb-8">Términos y Condiciones</h1>
      
      <div className="space-y-6 text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm">
        <p><strong>Última actualización:</strong> {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold text-black dark:text-white pt-4">1. Naturaleza del Servicio</h2>
        <p>
          NOVA Store actúa como un escaparate o catálogo digital. La reserva de un producto a través de nuestra plataforma no constituye una compra directa ni un pago inmediato, sino una <strong>solicitud de pedido</strong> que será procesada manualmente por nuestro equipo.
        </p>

        <h2 className="text-xl font-bold text-black dark:text-white pt-4">2. Disponibilidad de Productos</h2>
        <p>
          Todos los pedidos están sujetos a disponibilidad de stock. En caso de que un producto no esté disponible después de realizada la reserva, nos pondremos en contacto contigo para ofrecerte una alternativa o cancelar la solicitud sin compromiso.
        </p>

        <h2 className="text-xl font-bold text-black dark:text-white pt-4">3. Precios y Pagos</h2>
        <p>
          Los precios mostrados en la web son informativos y en dólares (USD) o la moneda especificada. El pago se realizará exclusivamente <strong>contra entrega</strong> o en el punto de venta físico al momento de recibir el producto. No se realizan cargos a tarjetas en esta plataforma.
        </p>

        <h2 className="text-xl font-bold text-black dark:text-white pt-4">4. Envíos y Entregas</h2>
        <p>
          Los tiempos de entrega se coordinarán por teléfono o WhatsApp una vez confirmado el pedido. NOVA Store no se hace responsable por retrasos ocasionados por fuerza mayor o por terceros encargados del transporte.
        </p>

        <h2 className="text-xl font-bold text-black dark:text-white pt-4">5. Protección de Datos</h2>
        <p>
          Los datos proporcionados (nombre, teléfono, dirección) serán utilizados única y exclusivamente para la gestión y entrega de tu pedido. No compartimos tu información con terceros ajenos a la transacción comercial.
        </p>
      </div>
    </div>
  )
}