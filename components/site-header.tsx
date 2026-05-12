import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface SiteHeaderProps {
  currentPage?: 'foods' | 'recipes' | 'molecules' | 'favorites' | 'home'
}

export function SiteHeader({ currentPage = 'home' }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">🧬</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            biofuwed
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          <Link 
            href="/foods" 
            className={`transition ${
              currentPage === 'foods' 
                ? 'text-green-600 font-semibold' 
                : 'text-gray-700 hover:text-green-600'
            }`}
          >
            Alimentos
          </Link>
          <Link 
            href="/recipes" 
            className={`transition ${
              currentPage === 'recipes' 
                ? 'text-green-600 font-semibold' 
                : 'text-gray-700 hover:text-green-600'
            }`}
          >
            Recetas
          </Link>
          <Link 
            href="/molecules" 
            className={`transition ${
              currentPage === 'molecules' 
                ? 'text-green-600 font-semibold' 
                : 'text-gray-700 hover:text-green-600'
            }`}
          >
            Moléculas
          </Link>
          <Link 
            href="/favorites" 
            className={`transition font-semibold ${
              currentPage === 'favorites' 
                ? 'text-red-600' 
                : 'text-red-600 hover:text-red-700'
            }`}
          >
            ❤️ Favoritos
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="outline" size="sm" className="border-green-300 text-green-700 hover:bg-green-50">
              Iniciar Sesión
            </Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button size="sm" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
              Registrarse
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
