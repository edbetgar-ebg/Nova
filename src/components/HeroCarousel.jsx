import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Datos de las diapositivas (puedes cambiarlos a tu gusto)
const slides = [
  {
    id: 1,
    title: "Nueva Colección",
    subtitle: "Otoño / Invierno 2026",
    description: "Descubre las piezas esenciales que definirán tu estilo esta temporada.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    link: "/product/1", // Enlaza a un producto de ejemplo
    cta: "Ver Colección"
  },
  {
    id: 2,
    title: "Hasta 40% OFF",
    subtitle: "Oferta Exclusiva Web",
    description: "Renueva tu armario con nuestros básicos favoritos a precios increíbles.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
    link: "/product/2",
    cta: "Aprovechar Oferta"
  },
  {
    id: 3,
    title: "Accesorios Premium",
    subtitle: "El detalle que marca la diferencia",
    description: "Completa tu look con nuestra nueva línea de accesorios de edición limitada.",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?q=80&w=2070&auto=format&fit=crop",
    link: "/product/6",
    cta: "Explorar Accesorios"
  }
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Cambio automático de diapositiva cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  const slide = slides[currentSlide]

  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] bg-neutral-900 overflow-hidden">
      
      {/* 1. Imagen de fondo animada (Efecto Ken Burns) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {/* Capa oscura para que el texto se lea bien */}
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Contenido de texto flotante */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              {slide.subtitle}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
              {slide.title}
            </h1>
            <p className="text-lg md:text-xl text-neutral-200 mb-10 max-w-lg">
              {slide.description}
            </p>
            <Link 
              to={slide.link}
              className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-neutral-200 hover:scale-105 transition-all duration-300"
            >
              {slide.cta}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 3. Controles (Flechas) */}
      <div className="absolute bottom-10 right-10 z-20 flex gap-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-sm"
        >
          ←
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-sm"
        >
          →
        </button>
      </div>

      {/* 4. Indicadores (Puntitos) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSlide === idx ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  )
}