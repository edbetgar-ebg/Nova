import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-neutral-100 dark:bg-[#252527] border-t border-neutral-200 dark:border-neutral-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-black tracking-tighter">NOVA.</h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs">
              Diseñando y construyendo experiencias digitales que la gente ama usar.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Enlaces</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">Tienda</Link></li>
              <li><Link to="/cart" className="text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors">Carrito</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contacto Directo</h4>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/5354341857" target="_blank" rel="noreferrer" className="text-neutral-600 dark:text-neutral-400 hover:text-green-500 transition-colors flex items-center gap-2">
                  <Phone className="w-4 h-4" /> +53 54341857
                </a>
              </li>
              <li>
                <a href="mailto:edbetgar@gmail.com" className="text-neutral-600 dark:text-neutral-400 hover:text-blue-500 transition-colors flex items-center gap-2">
                  <Mail className="w-4 h-4" /> edbetgar@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>© {currentYear} NOVA Store. Todos los derechos reservados.</p>
          <p>Diseñado por Edgar Betancourt</p>
        </div>
      </div>
    </footer>
  )
}