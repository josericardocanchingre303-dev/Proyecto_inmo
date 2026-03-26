import Link from 'next/link'
import { Building2, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="h-6 w-6 text-accent" />
              <span className="font-display font-bold text-xl">InmoPlatform</span>
            </div>
            <p className="text-gray-400 text-sm">
              Encuentra la propiedad perfecta para ti. Casas, departamentos y locales comerciales.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Explorar</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/properties" className="hover:text-white transition">Propiedades</Link></li>
              <li><Link href="/venta" className="hover:text-white transition">Venta</Link></li>
              <li><Link href="/alquiler" className="hover:text-white transition">Alquiler</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Soporte</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/contact" className="hover:text-white transition">Contacto</Link></li>
              <li><Link href="/terms" className="hover:text-white transition">Términos y condiciones</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition">Política de privacidad</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Síguenos</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-gray-400 hover:text-white transition">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} InmoPlatform. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
