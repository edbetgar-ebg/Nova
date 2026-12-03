import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function HeroCarousel() {
  const [slides, setSlides] = useState([])
  const [delay, setDelay] = useState(5000) // Tiempo en ms
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    fetch("https://raw.githubusercontent.com/edbetgar-ebg/Nova/main/src/data/carousel.json")
      .then(res => res.json())
      .then(data => {
        setSlides(data.slides || [])
        setDelay(data.delay || 5000)
      })
      .catch(err => console.error("Error cargando carrusel", err))
  }, [])

  // Temporizador para pasar de slide
  useEffect(() => {
    if (slides.length <= 1) return
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, delay)
    return () => clearInterval(interval)
  }, [slides.length, delay])

  if (slides.length === 0) return null

  const nextSlide = () => setCurrent(prev => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent(prev => (prev - 1 + slides.length) % slides.length)
  const slide = slides[current]

  // Duración base de las transiciones (1.2 segundos)
  const transitionDuration = 1.2

  return (
    <div className="relative w-full h-[85vh] bg-neutral-900 overflow-hidden">
      
      {/* IMAGEN DE FONDO */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.1 }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: transitionDuration, 
            ease: "easeInOut" 
          }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={slide.image} 
            alt={slide.title} 
            className="w-full h-full object-cover" 
          />
        </motion.div>
      </AnimatePresence>

      {/* TEXTO Y BOTÓN */}
      <div className="relative z-20 h-full max-w-7xl mx-auto px-8 md:px-16 flex flex-col justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${current}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ 
              duration: transitionDuration, 
              ease: "easeInOut" 
            }}
            className="max-w-2xl text-white pointer-events-auto"
          >
            {slide.subtitle && (
              <span className="inline-block py-1 px-4 border border-white/40 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm">
                {slide.subtitle}
              </span>
            )}
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
              {slide.title}
            </h1>
            
            {slide.description && (
              <p className="text-lg text-neutral-200 mb-10 max-w-md leading-relaxed">
                {slide.description}
              </p>
            )}

            <Link 
              to={slide.link || '/'}
              className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-neutral-200 transition-colors"
            >
              Ver Colección
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FLECHAS DE NAVEGACIÓN */}
      <div className="absolute bottom-12 right-12 z-30 flex gap-4">
        <button onClick={prevSlide} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-sm cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button onClick={nextSlide} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/40 text-white hover:bg-white hover:text-black transition-colors backdrop-blur-sm cursor-pointer">
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* PUNTOS INDICADORES */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              current === idx ? 'bg-white w-10' : 'bg-white/40 w-4 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}