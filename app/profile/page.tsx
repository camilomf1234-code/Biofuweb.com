'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

interface Profile {
  id: string
  full_name: string
  avatar_url: string
  preferred_language: string
  dietary_preferences: string
  health_goals: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState<Partial<Profile>>({})
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient()
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/auth/login')
        return
      }

      setUser(user)

      // Fetch profile
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error)
      } else if (data) {
        setProfile(data)
        setFormData(data)
      }

      setLoading(false)
    }

    checkAuth()
  }, [router])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  const handleSaveProfile = async () => {
    const supabase = createClient()
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        ...formData,
        updated_at: new Date().toISOString(),
      })

    if (error) {
      console.error('Error updating profile:', error)
    } else {
      setProfile(formData as Profile)
      setEditing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <p className="text-gray-600">Cargando perfil...</p>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-blue-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              biofuwed
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/foods" className="text-gray-700 hover:text-blue-600">Alimentos</Link>
            <Link href="/recipes" className="text-gray-700 hover:text-blue-600">Recetas</Link>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-red-300 text-red-700 hover:bg-red-50"
            >
              Cerrar Sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">Mi Perfil</h1>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* User Info Card */}
          <Card className="md:col-span-1 border-blue-200">
            <CardHeader>
              <CardTitle>Información de Cuenta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="w-full h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center text-5xl">
                👤
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">ID de Usuario</p>
                <p className="font-mono text-xs text-gray-500 break-all">{user.id}</p>
              </div>
            </CardContent>
          </Card>

          {/* Profile Form */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border-blue-200">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Información Personal</CardTitle>
                  <CardDescription>Actualiza tu perfil y preferencias</CardDescription>
                </div>
                {!editing && (
                  <Button
                    onClick={() => setEditing(true)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Editar
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Nombre Completo</label>
                  {editing ? (
                    <Input
                      value={formData.full_name || ''}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      placeholder="Tu nombre"
                      className="border-blue-300"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.full_name || 'No especificado'}</p>
                  )}
                </div>

                {/* Dietary Preferences */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Preferencias Dietéticas</label>
                  {editing ? (
                    <Input
                      value={formData.dietary_preferences || ''}
                      onChange={(e) => setFormData({ ...formData, dietary_preferences: e.target.value })}
                      placeholder="Ej: Vegetariano, Sin gluten, etc."
                      className="border-blue-300"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.dietary_preferences || 'No especificado'}</p>
                  )}
                </div>

                {/* Health Goals */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Objetivos de Salud</label>
                  {editing ? (
                    <Input
                      value={formData.health_goals || ''}
                      onChange={(e) => setFormData({ ...formData, health_goals: e.target.value })}
                      placeholder="Ej: Pérdida de peso, Ganancia muscular, etc."
                      className="border-blue-300"
                    />
                  ) : (
                    <p className="text-gray-900">{profile?.health_goals || 'No especificado'}</p>
                  )}
                </div>

                {/* Language */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">Idioma Preferido</label>
                  {editing ? (
                    <select
                      value={formData.preferred_language || 'es'}
                      onChange={(e) => setFormData({ ...formData, preferred_language: e.target.value })}
                      className="w-full px-3 py-2 border border-blue-300 rounded-lg"
                    >
                      <option value="es">Español</option>
                      <option value="en">English</option>
                    </select>
                  ) : (
                    <p className="text-gray-900">
                      {formData.preferred_language === 'es' ? 'Español' : 'English'}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                {editing && (
                  <div className="flex gap-4 pt-4">
                    <Button
                      onClick={handleSaveProfile}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Guardar Cambios
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEditing(false)
                        setFormData(profile || {})
                      }}
                      className="flex-1"
                    >
                      Cancelar
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Favorites Section */}
        <Card className="border-blue-200 mb-12">
          <CardHeader>
            <CardTitle>Mis Favoritos</CardTitle>
            <CardDescription>Alimentos y recetas que has marcado como favoritas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">Aún no tienes favoritos guardados</p>
              <div className="flex gap-4 justify-center">
                <Link href="/foods">
                  <Button className="bg-blue-600 hover:bg-blue-700">Ver Alimentos</Button>
                </Link>
                <Link href="/recipes">
                  <Button variant="outline">Ver Recetas</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
