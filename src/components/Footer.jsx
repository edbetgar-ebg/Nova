import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-white dark:bg-[#1c1c1e] border-t border-neutral-200 dark:border-neutral-800 pt-10 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-8">
          
          <div className="max-w-xs">
            <h3 className="text-xl font-black tracking-tighter mb-2">NOVA.</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Diseñando y construyendo experiencias digitales de primer nivel.
            </p>
          </div>

          <div className="flex gap-12 sm:gap-20">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest text-neutral-400 mb-3">Útiles</h4>
              <ul className="space-y-2">
                <li><Link to="/guia" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors">Guía de Compra</Link></li>
                <li><Link to="/terminos" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors">Términos y Condiciones</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest text-neutral-400 mb-3">Contacto</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://wa.me/5354341857" target="_blank" rel="noreferrer" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-green-500 transition-colors flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" /> +53 54341857
                  </a>
                </li>
                <li>
                  <a href="mailto:edbetgar@gmail.com" className="text-sm text-neutral-600 dark:text-neutral-300 hover:text-blue-500 transition-colors flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5" /> edbetgar@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-neutral-400">
          <p>© {currentYear} NOVA Store.</p>
          <p>Diseñado por Edgar Betancourt</p>
        </div>
      </div>
    </footer>
  )
}