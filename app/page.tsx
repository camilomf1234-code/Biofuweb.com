'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  const [user, setUser] = useState<any>(null)

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-green-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">🧬</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              biofuwed
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-700 hover:text-green-600 transition">
              Características
            </a>
            <a href="#explore" className="text-gray-700 hover:text-green-600 transition">
              Explorar
            </a>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                  Iniciar Sesión
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                  Registrarse
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 max-w-6xl mx-auto px-4 py-16 md:py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-balance">
              Descubre la Química de tu Alimentación
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Explora la estructura molecular de tus alimentos favoritos, aprende sobre nutrientes, vitaminas y minerales. 
              biofuwed te ayuda a comprender la ciencia detrás de una alimentación saludable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/foods">
                <Button size="lg" className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 w-full sm:w-auto">
                  Explorar Alimentos
                </Button>
              </Link>
              <Link href="/recipes">
                <Button size="lg" variant="outline" className="border-green-300 text-green-700 hover:bg-green-50 w-full sm:w-auto">
                  Ver Recetas
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative h-80 md:h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </div>
            <div className="text-center z-10">
              <div className="text-6xl mb-4">🥗</div>
              <p className="text-xl font-semibold text-gray-700">Nutrición Interactiva</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Características Principales
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/foods">
              <Card className="border-green-200 hover:shadow-lg transition cursor-pointer h-full">
                <CardHeader>
                  <div className="text-4xl mb-4">🔍</div>
                  <CardTitle>Explorador de Alimentos</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription>
                    Descubre miles de alimentos, sus nutrientes, vitaminas y minerales. Busca, filtra y compara información nutricional completa.
                  </CardDescription>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
                    Explorar Alimentos
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/molecules">
              <Card className="border-blue-200 hover:shadow-lg transition cursor-pointer h-full">
                <CardHeader>
                  <div className="text-4xl mb-4">🧪</div>
                  <CardTitle>Moléculas 3D</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription>
                    Visualiza la estructura química de proteínas, vitaminas, carbohidratos y otros componentes de los alimentos en 3D interactivo.
                  </CardDescription>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
                    Ver Moléculas
                  </Button>
                </CardContent>
              </Card>
            </Link>

            <Link href="/recipes">
              <Card className="border-orange-200 hover:shadow-lg transition cursor-pointer h-full">
                <CardHeader>
                  <div className="text-4xl mb-4">👨‍🍳</div>
                  <CardTitle>Recetas Saludables</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription>
                    Aprende recetas nutritivas con análisis detallado de su composición química, beneficios y modo de preparación paso a paso.
                  </CardDescription>
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800">
                    Explorar Recetas
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="explore" className="py-16 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Comienza tu Viaje hacia una Alimentación Consciente
            </h2>
            <p className="text-lg text-green-50 mb-8">
              Acceso gratuito a nuestra base de datos interactiva de alimentos, moléculas químicas y recetas saludables
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-semibold mb-2">Base de Datos Completa</h3>
              <p className="text-sm text-green-50">
                Acceso a la información nutricional completa de cientos de alimentos
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
              <div className="text-3xl mb-3">🧬</div>
              <h3 className="font-semibold mb-2">Visualización 3D</h3>
              <p className="text-sm text-green-50">
                Descubre la estructura química de vitaminas, proteínas y más
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-lg p-6 text-white">
              <div className="text-3xl mb-3">💡</div>
              <h3 className="font-semibold mb-2">Educación Interactiva</h3>
              <p className="text-sm text-green-50">
                Aprende la química detrás de tus alimentos favoritos
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/molecules">
              <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50 w-full sm:w-auto font-semibold">
                Ver Moléculas 3D
              </Button>
            </Link>
            <Link href="/recipes">
              <Button size="lg" className="bg-white/20 text-white border-white border hover:bg-white/30 w-full sm:w-auto font-semibold">
                Descubrir Recetas
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  biofuwed
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Educación en nutrición y química de alimentos
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Plataforma</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/foods" className="text-gray-600 hover:text-green-600">Alimentos</Link></li>
                <li><Link href="/recipes" className="text-gray-600 hover:text-green-600">Recetas</Link></li>
                <li><Link href="/molecules" className="text-gray-600 hover:text-green-600">Moléculas</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Usuario</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/auth/login" className="text-gray-600 hover:text-green-600">Iniciar Sesión</Link></li>
                <li><Link href="/auth/sign-up" className="text-gray-600 hover:text-green-600">Registrarse</Link></li>
                <li><Link href="/auth/error" className="text-gray-600 hover:text-green-600">Perfil</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-600 hover:text-green-600">Privacidad</a></li>
                <li><a href="#" className="text-gray-600 hover:text-green-600">Términos</a></li>
                <li><a href="#" className="text-gray-600 hover:text-green-600">Contacto</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2026 biofuwed. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
