import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/useCart'
import { validatePhone, validateCI, validateEmail } from '../utils/validators'
import { ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react'

export default function Checkout() {
  const { cart, getTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [method, setMethod] = useState('delivery')
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', ci: '', address: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (cart.length === 0) navigate('/cart')
  }, [cart, navigate])

  if (cart.length === 0) return null

  const getInputClass = (fieldName) => {
    const baseClass = "w-full p-4 rounded-xl border-2 bg-transparent outline-none transition-all duration-300 text-sm sm:text-base "
    if (errors[fieldName]) return baseClass + "border-red-500 text-red-600 focus:ring-4 focus:ring-red-500/20"
    if (formData[fieldName]) return baseClass + "border-green-500 focus:border-green-500 focus:ring-4 focus:ring-green-500/20"
    return baseClass + "border-neutral-300 dark:border-neutral-700 focus:border-black dark:focus:border-white"
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    const newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio'
    if (!validatePhone(formData.phone)) newErrors.phone = 'Teléfono inválido (8 dígitos)'
    if (formData.email && !validateEmail(formData.email)) newErrors.email = 'Correo inválido'
    if (method === 'delivery') {
      if (!validateCI(formData.ci)) newErrors.ci = 'Carné inválido (11 dígitos)'
      if (!formData.address.trim()) newErrors.address = 'La dirección es obligatoria'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    try {
      const generatedOrderId = `ORD-${Date.now()}`
      const orderData = {
        orderId: generatedOrderId,
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email || 'No proporcionado',
        address: method === 'delivery' ? formData.address : 'Reservación en Tienda',
        items: cart.map(item => `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)} | ${item.supplierId || 'SUP-DEFAULT'}`).join('\n'),
        total: `$${getTotal().toFixed(2)}`
      }

      const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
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
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Link to="/cart" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Volver al carrito
      </Link>

      <h1 className="text-2xl sm:text-3xl font-bold mb-8">Finalizar Reserva</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Selección de Método */}
        <div>
          <h2 className="text-lg font-bold mb-3">Método de Entrega</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button type="button" onClick={() => setMethod('delivery')} className={`p-4 rounded-xl border-2 text-left transition-all ${method === 'delivery' ? 'border-black dark:border-white bg-neutral-50 dark:bg-[#2c2c2e]' : 'border-neutral-200 dark:border-neutral-800 opacity-60'}`}>
              <span className="block font-bold mb-1">Envío a Domicilio</span>
              <span className="text-xs text-neutral-500">Pago contra entrega</span>
            </button>
            <button type="button" onClick={() => setMethod('pickup')} className={`p-4 rounded-xl border-2 text-left transition-all ${method === 'pickup' ? 'border-black dark:border-white bg-neutral-50 dark:bg-[#2c2c2e]' : 'border-neutral-200 dark:border-neutral-800 opacity-60'}`}>
              <span className="block font-bold mb-1">Reservación</span>
              <span className="text-xs text-neutral-500">Pago en tienda física</span>
            </button>
          </div>
        </div>

        {/* Datos Personales */}
        <div className="space-y-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-bold mb-3">Tus Datos</h2>
          
          <div>
            <input type="text" placeholder="Nombre completo *" value={formData.name} onChange={e => { setFormData({...formData, name: e.target.value}); setErrors({...errors, name: ''}) }} className={getInputClass('name')} />
            <AnimatePresence>{errors.name && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs mt-1 font-medium">{errors.name}</motion.p>}</AnimatePresence>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input type="tel" placeholder="Teléfono (ej. 55555555) *" value={formData.phone} onChange={e => { setFormData({...formData, phone: e.target.value}); setErrors({...errors, phone: ''}) }} className={getInputClass('phone')} />
              <AnimatePresence>{errors.phone && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</motion.p>}</AnimatePresence>
            </div>
            <div>
              <input type="email" placeholder="Correo electrónico (Opcional)" value={formData.email} onChange={e => { setFormData({...formData, email: e.target.value}); setErrors({...errors, email: ''}) }} className={getInputClass('email')} />
              <AnimatePresence>{errors.email && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs mt-1 font-medium">{errors.email}</motion.p>}</AnimatePresence>
            </div>
          </div>

          {method === 'delivery' && (
            <>
              <div>
                <input type="text" placeholder="Carné de Identidad *" value={formData.ci} onChange={e => { setFormData({...formData, ci: e.target.value}); setErrors({...errors, ci: ''}) }} className={getInputClass('ci')} />
                <AnimatePresence>{errors.ci && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs mt-1 font-medium">{errors.ci}</motion.p>}</AnimatePresence>
              </div>
              <div>
                <textarea placeholder="Dirección de entrega *" value={formData.address} onChange={e => { setFormData({...formData, address: e.target.value}); setErrors({...errors, address: ''}) }} className={getInputClass('address')} rows="2"></textarea>
                <AnimatePresence>{errors.address && <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-500 text-xs mt-1 font-medium">{errors.address}</motion.p>}</AnimatePresence>
              </div>
            </>
          )}
        </div>

        {/* Resumen y Botón */}
        <div className="bg-white dark:bg-[#2c2c2e] p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 sticky bottom-4 shadow-lg mt-8">
          <div className="flex justify-between font-bold text-lg mb-4">
            <span>Total</span>
            <span>${getTotal().toFixed(2)}</span>
          </div>
          
          {submitError && <p className="text-red-500 text-sm mb-3">{submitError}</p>}

          <button type="submit" disabled={isSubmitting} className="w-full flex justify-center items-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity disabled:opacity-50">
            {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Enviando...</> : 'Confirmar Reservación'}
          </button>
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-500 mt-3">
            <ShieldCheck className="w-4 h-4" /> Pago seguro contra entrega.
          </div>
        </div>

      </form>
    </div>
  )
}