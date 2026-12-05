import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HeroCarousel() {
  const [slides, setSlides] = useState([])
  const [delay, setDelay] = useState(5000)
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

  useEffect(() => {
    if (slides.length <= 1) return
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length)
    }, delay)
    return () => clearInterval(interval)
  }, [slides.length, delay])

  if (slides.length === 0) return null

  const slide = slides[current]

  return (
    <div className="relative w-full h-[50vh] sm:h-[70vh] bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
      
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/30 z-10" /> {/* Filtro más suave */}
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-8 flex flex-col justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="max-w-lg text-white pointer-events-auto"
          >
            {slide.subtitle && (
              <span className="inline-block py-1 px-3 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase mb-3">
                {slide.subtitle}
              </span>
            )}
            
            {/* Título proporcionado */}
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight mb-3 leading-tight">
              {slide.title}
            </h1>
            
            {slide.description && (
              <p className="text-sm sm:text-base text-neutral-200 mb-6 line-clamp-2">
                {slide.description}
              </p>
            )}

            {/* Botón estilo Apple (más pequeño) */}
            <Link 
              to={slide.link || '/'}
              className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-medium text-sm hover:scale-105 transition-transform"
            >
              Ver Colección
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Puntos Indicadores */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              current === idx ? 'bg-white w-6' : 'bg-white/40 w-1.5 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  )
}