'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SiteHeader } from '@/components/site-header'

interface Favorite {
  id: string
  user_id: string
  food_id: string | null
  recipe_id: string | null
  favorite_type: string
  food?: { id: string; name: string; image_url: string; category: string }
  recipe?: { id: string; title: string; image_url: string; category: string }
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchFavorites = async () => {
      const supabase = createClient()

      // Get current user
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      if (!currentUser) {
        setLoading(false)
        return
      }

      // Fetch favorites with related data
      const { data: favData } = await supabase
        .from('user_favorites')
        .select(`
          id,
          user_id,
          food_id,
          recipe_id,
          favorite_type,
          food:food_id (
            id,
            name,
            image_url,
            category
          ),
          recipe:recipe_id (
            id,
            title,
            image_url,
            category
          )
        `)
        .eq('user_id', currentUser.id)

      if (favData) {
        setFavorites(favData as any)
      }

      setLoading(false)
    }

    fetchFavorites()
  }, [])

  const removeFavorite = async (favoriteId: string) => {
    const supabase = createClient()
    await supabase.from('user_favorites').delete().eq('id', favoriteId)
    setFavorites(favorites.filter(f => f.id !== favoriteId))
  }

  const foodFavorites = favorites.filter(f => f.food_id)
  const recipeFavorites = favorites.filter(f => f.recipe_id)

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
        <SiteHeader currentPage="favorites" />
        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔐</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Inicia Sesión para Ver Favoritos</h1>
            <p className="text-gray-600 mb-8">Necesitas estar registrado para guardar y ver tus favoritos</p>
            <Link href="/auth/login">
              <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 size-lg">
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
      <SiteHeader currentPage="favorites" />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Mis Favoritos</h1>
          <p className="text-lg text-gray-600">
            Aquí encuentras todos los alimentos y recetas que marcaste como favoritos
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Cargando favoritos...</p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Aún no tienes favoritos</h2>
            <p className="text-gray-600 mb-8">
              Comienza a explorar alimentos y recetas para agregar tus favoritos
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/foods">
                <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
                  Explorar Alimentos
                </Button>
              </Link>
              <Link href="/recipes">
                <Button className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800">
                  Explorar Recetas
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Food Favorites */}
            {foodFavorites.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-4xl">🥗</span>
                  Alimentos Favoritos ({foodFavorites.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {foodFavorites.map(fav => (
                    <Card key={fav.id} className="border-green-200 hover:shadow-lg transition">
                      <div className="w-full h-40 bg-gray-200 rounded-t-lg overflow-hidden">
                        {fav.food?.image_url && (
                          <img src={fav.food.image_url} alt={fav.food.name} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <CardHeader>
                        <CardTitle>{fav.food?.name}</CardTitle>
                        <CardDescription>{fav.food?.category}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Link href={`/foods/${fav.food_id}`}>
                          <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                            Ver Detalles
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          className="w-full border-red-300 text-red-600 hover:bg-red-50"
                          onClick={() => removeFavorite(fav.id)}
                        >
                          Eliminar de Favoritos
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Recipe Favorites */}
            {recipeFavorites.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-4xl">👨‍🍳</span>
                  Recetas Favoritas ({recipeFavorites.length})
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recipeFavorites.map(fav => (
                    <Card key={fav.id} className="border-orange-200 hover:shadow-lg transition">
                      <div className="w-full h-40 bg-gray-200 rounded-t-lg overflow-hidden">
                        {fav.recipe?.image_url && (
                          <img src={fav.recipe.image_url} alt={fav.recipe.title} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <CardHeader>
                        <CardTitle>{fav.recipe?.title}</CardTitle>
                        <CardDescription>{fav.recipe?.category}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Link href={`/recipes/${fav.recipe_id}`}>
                          <Button className="w-full bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700">
                            Ver Receta
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          className="w-full border-red-300 text-red-600 hover:bg-red-50"
                          onClick={() => removeFavorite(fav.id)}
                        >
                          Eliminar de Favoritos
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
