import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import Link from 'next/link'

export default function Page() {
  return (
    <div className="min-h-svh bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          {/* Logo/Brand */}
          <div className="text-center mb-4">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              biofuwed
            </h1>
            <p className="text-gray-600 text-sm mt-2">Aprende sobre la química de los alimentos</p>
          </div>

          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="text-center">
              <div className="text-5xl mb-4">📧</div>
              <CardTitle className="text-2xl text-gray-900">
                ¡Cuenta Creada Exitosamente!
              </CardTitle>
              <CardDescription className="text-gray-600 text-base">
                Confirma tu email para activar tu cuenta
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main message */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  Te hemos enviado un email de confirmación a tu dirección de correo. 
                  Haz clic en el enlace dentro del email para verificar tu cuenta y comenzar a explorar biofuwed.
                </p>
              </div>

              {/* Step by step instructions */}
              <div className="space-y-3">
                <p className="font-semibold text-gray-900 text-sm">¿Qué hacer ahora?</p>
                <ol className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    <span>Abre tu email y busca el mensaje de biofuwed</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    <span>Haz clic en el enlace &quot;Confirmar Email&quot;</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    <span>Serás redirigido a la página de login automáticamente</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                    <span>Inicia sesión y comienza a explorar</span>
                  </li>
                </ol>
              </div>

              {/* Warning */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs text-yellow-800">
                  <span className="font-semibold">💡 Consejo:</span> Si no ves el email en los próximos minutos, revisa tu carpeta de spam o correo no deseado.
                </p>
              </div>

              {/* Action buttons */}
              <div className="pt-2 space-y-3">
                <Link href="/auth/login" className="block">
                  <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold">
                    Ya Confirmé mi Email
                  </Button>
                </Link>
                
                <Link href="/" className="block">
                  <Button variant="outline" className="w-full border-green-300 text-green-700 hover:bg-green-50">
                    Volver a Inicio
                  </Button>
                </Link>
              </div>

              {/* Support info */}
              <div className="text-center text-xs text-gray-500">
                <p>¿Problemas? <Link href="/auth/error" className="text-green-600 hover:text-green-700 underline">Contacta soporte</Link></p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
