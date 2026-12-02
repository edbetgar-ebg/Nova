import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { validatePhone, validateCI, validateEmail } from '../utils/validators'
import { ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react'

export default function Checkout() {
  const { cart, getTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [method, setMethod] = useState('delivery')
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', ci: '', address: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart')
    }
  }, [cart, navigate])

  if (cart.length === 0) return null

   const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!validatePhone(formData.phone)) newErrors.phone = 'Teléfono inválido (8 dígitos)'
    if (formData.email && !validateEmail(formData.email)) newErrors.email = 'Correo inválido'
    
    if (method === 'delivery') {
      if (!validateCI(formData.ci)) newErrors.ci = 'Carné de Identidad inválido (11 dígitos)'
      if (!formData.address.trim()) newErrors.address = 'La dirección es obligatoria'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    try {
      const nuevoOrderId = `ORD-${Date.now()}`;

      const orderData = {
        orderId: nuevoOrderId, // <-- Lo enviamos al Excel
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email || 'No proporcionado',
        address: method === 'delivery' ? formData.address : 'Reservación en Tienda',
        items: cart.map(item => `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)} | ${item.supplierId || 'SUP-DEFAULT'}`).join('\n'),
        total: `$${getTotal().toFixed(2)}`
      }

      // 👇 AQUÍ LEEMOS LA URL DEL ARCHIVO .ENV 👇
      const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        // 👇 ESTO ES CLAVE PARA EVITAR EL ERROR DE CORS 👇
        headers: { 
          'Content-Type': 'text/plain;charset=utf-8' 
        },
        body: JSON.stringify(orderData)
      })

      const data = await response.json()

      if (data.result === "success") {
        clearCart()
        navigate('/order-success')
      } else {
        setSubmitError('Hubo un problema al enviar el pedido.')
      }
    } catch (error) {
      console.error("Error al enviar:", error)
      setSubmitError('Error de conexión. Revisa tu internet.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-8">
        <Link to="/cart" className="flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Volver al carrito
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-8 text-center">Finalizar Reserva</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8 bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800">
        
        <div>
          <h2 className="text-xl font-bold mb-4">Método de Entrega</h2>
          <div className="grid grid-cols-2 gap-4">
            <button type="button" onClick={() => setMethod('delivery')} className={`p-4 rounded-xl border-2 text-left ${method === 'delivery' ? 'border-black dark:border-white bg-neutral-50 dark:bg-neutral-800' : 'border-neutral-200 dark:border-neutral-700'}`}>
              <span className="block font-bold mb-1">Envío a Domicilio</span>
              <span className="text-sm text-neutral-500">Pago contra entrega</span>
            </button>
            <button type="button" onClick={() => setMethod('pickup')} className={`p-4 rounded-xl border-2 text-left ${method === 'pickup' ? 'border-black dark:border-white bg-neutral-50 dark:bg-neutral-800' : 'border-neutral-200 dark:border-neutral-700'}`}>
              <span className="block font-bold mb-1">Reservación</span>
              <span className="text-sm text-neutral-500">Pago en tienda física</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold">Tus Datos</h2>
          <div>
            <input type="text" placeholder="Nombre completo *" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-neutral-800 dark:border-neutral-700" />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input type="tel" placeholder="Teléfono (ej. 55555555) *" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-neutral-800 dark:border-neutral-700" />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>
            <div>
              <input type="email" placeholder="Correo electrónico (Opcional)" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-neutral-800 dark:border-neutral-700" />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>
          {method === 'delivery' && (
            <>
              <div>
                <input type="text" placeholder="Carné de Identidad (11 dígitos) *" value={formData.ci} onChange={e => setFormData({...formData, ci: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-neutral-800 dark:border-neutral-700" />
                {errors.ci && <p className="text-red-500 text-sm mt-1">{errors.ci}</p>}
              </div>
              <div>
                <textarea placeholder="Dirección de entrega completa *" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-3 rounded-lg border dark:bg-neutral-800 dark:border-neutral-700" rows="2"></textarea>
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>
            </>
          )}
        </div>

        <div className="bg-neutral-50 dark:bg-neutral-800 p-6 rounded-xl">
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total a pagar:</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <ShieldCheck className="w-4 h-4" /> El pago se realizará contra entrega o en tienda física.
          </div>
        </div>

        {submitError && <p className="text-red-500 text-center font-medium bg-red-50 p-3 rounded-lg">{submitError}</p>}

        <button type="submit" disabled={isSubmitting} className="w-full flex justify-center items-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold hover:opacity-90 transition-opacity disabled:opacity-50">
          {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Enviando Pedido...</> : 'Confirmar Reservación'}
        </button>
      </form>
    </div>
  )
}