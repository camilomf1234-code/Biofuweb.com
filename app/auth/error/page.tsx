'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ErrorPage() {
  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex flex-col">
      {/* Header */}
      <header className="border-b border-red-200 bg-white/95">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              biofuwed
            </span>
          </Link>
        </div>
      </header>

      {/* Error Content */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          <Card className="border-red-200">
            <CardHeader>
              <div className="text-5xl mb-4">⚠️</div>
              <CardTitle className="text-2xl">
                {error ? 'Error de Autenticación' : 'Algo salió mal'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                {error ? (
                  <div>
                    <p className="text-sm text-red-600 font-semibold mb-2">Código de error:</p>
                    <p className="text-sm text-gray-600 font-mono bg-red-50 p-3 rounded">
                      {error}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-gray-600">
                    Ocurrió un error no especificado durante la autenticación.
                  </p>
                )}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                Por favor, intenta de nuevo o contacta con soporte si el problema persiste.
              </p>

              {/* Email confirmation help */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-blue-900 mb-2">📧 ¿Problema con confirmación de email?</p>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>✓ Revisa tu carpeta de spam o correo no deseado</li>
                  <li>✓ Verifica que el link de confirmación sea válido</li>
                  <li>✓ Intenta registrarte de nuevo si el email ha expirado</li>
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/auth/login" className="w-full">
                  <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    Volver a Iniciar Sesión
                  </Button>
                </Link>
                <Link href="/" className="w-full">
                  <Button variant="outline" className="w-full border-green-300 text-green-700 hover:bg-green-50">
                    Ir a la Página Principal
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
