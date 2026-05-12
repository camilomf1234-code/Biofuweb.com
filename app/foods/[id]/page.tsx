'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Food {
  id: string
  name: string
  scientific_name: string
  description: string
  category: string
  calories_per_100g: number
  protein_g: number
  carbs_g: number
  fat_g: number
  fiber_g: number
  vitamin_c_mg: number
  vitamin_a_ug: number
  calcium_mg: number
  iron_mg: number
  sodium_mg: number
  potassium_mg: number
  image_url: string
}

interface Molecule {
  id: string
  name: string
  chemical_formula: string
  molecular_weight: number
  health_benefits: string
  concentration_mg_per_100g: number
}

export default function FoodDetailPage() {
  const params = useParams()
  const foodId = params.id as string
  const [food, setFood] = useState<Food | null>(null)
  const [molecules, setMolecules] = useState<Molecule[]>([])
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchFoodData = async () => {
      const supabase = createClient()

      // Get current user
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      // Fetch food
      const { data: foodData, error: foodError } = await supabase
        .from('foods')
        .select('*')
        .eq('id', foodId)
        .single()

      if (foodError) {
        console.error('Error fetching food:', foodError)
        setLoading(false)
        return
      }

      setFood(foodData)

      // Fetch molecules for this food
      const { data: molData, error: molError } = await supabase
        .from('molecules_in_foods')
        .select(`
          molecule_id,
          concentration_mg_per_100g,
          molecules (
            id,
            name,
            chemical_formula,
            molecular_weight,
            health_benefits
          )
        `)
        .eq('food_id', foodId)

      if (!molError && molData) {
        const formattedMolecules = molData.map((item: any) => ({
          ...item.molecules,
          concentration_mg_per_100g: item.concentration_mg_per_100g,
        }))
        setMolecules(formattedMolecules)
      }

      // Check if food is favorited
      if (currentUser) {
        const { data: favData } = await supabase
          .from('user_favorites')
          .select('id')
          .eq('user_id', currentUser.id)
          .eq('food_id', foodId)
          .single()

        setIsFavorite(!!favData)
      }

      setLoading(false)
    }

    fetchFoodData()
  }, [foodId])

  const toggleFavorite = async () => {
    if (!user) {
      window.location.href = '/auth/login'
      return
    }

    const supabase = createClient()

    if (isFavorite) {
      // Remove from favorites
      await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('food_id', foodId)
    } else {
      // Add to favorites
      await supabase
        .from('user_favorites')
        .insert({
          user_id: user.id,
          food_id: foodId,
          favorite_type: 'food',
        })
    }

    setIsFavorite(!isFavorite)
  }

  const nutritionStats = food ? [
    { label: 'Calorías', value: food.calories_per_100g, unit: 'kcal' },
    { label: 'Proteína', value: food.protein_g, unit: 'g' },
    { label: 'Carbohidratos', value: food.carbs_g, unit: 'g' },
    { label: 'Grasas', value: food.fat_g, unit: 'g' },
    { label: 'Fibra', value: food.fiber_g, unit: 'g' },
  ] : []

  const minerals = food ? [
    { label: 'Calcio', value: food.calcium_mg, unit: 'mg' },
    { label: 'Hierro', value: food.iron_mg, unit: 'mg' },
    { label: 'Potasio', value: food.potassium_mg, unit: 'mg' },
    { label: 'Sodio', value: food.sodium_mg, unit: 'mg' },
  ] : []

  const vitamins = food ? [
    { label: 'Vitamina C', value: food.vitamin_c_mg, unit: 'mg' },
    { label: 'Vitamina A', value: food.vitamin_a_ug, unit: 'µg' },
  ] : []

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <p className="text-gray-600">Cargando alimento...</p>
      </div>
    )
  }

  if (!food) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        <header className="border-b border-green-200 bg-white/95">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Link href="/foods" className="text-green-600 hover:text-green-700">
              ← Volver
            </Link>
          </div>
        </header>
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Alimento no encontrado</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-green-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/foods" className="text-green-600 hover:text-green-700 font-semibold">
            ← Volver a Alimentos
          </Link>
          <Button
            variant={isFavorite ? 'default' : 'outline'}
            onClick={toggleFavorite}
            className={isFavorite ? 'bg-red-500 hover:bg-red-600' : 'border-green-300 text-green-700 hover:bg-green-50'}
          >
            {isFavorite ? '❤️ Favorito' : '🤍 Agregar a Favoritos'}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="md:col-span-1 flex flex-col items-center">
            {food && food.image_url ? (
              <div className="w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl border-3 border-green-200 flex items-center justify-center p-4">
                <img 
                  src={food.image_url} 
                  alt={food.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    console.log('[v0] Image failed to load:', food.image_url)
                    e.currentTarget.src = ''
                  }}
                />
              </div>
            ) : (
              <div className="w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-3xl overflow-hidden shadow-2xl border-3 border-green-200 flex items-center justify-center">
                <p className="text-gray-400 text-center text-lg">No hay imagen disponible</p>
              </div>
            )}
            <div className="mt-6 text-center">
              <h2 className="text-3xl font-bold text-gray-900">{food?.name}</h2>
              <p className="text-gray-600 italic text-lg">{food?.scientific_name}</p>
            </div>
          </div>

          {/* Food Info */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <p className="text-green-600 font-semibold text-sm mb-2">CATEGORÍA: {food.category}</p>
              <p className="text-gray-700 text-lg leading-relaxed">{food.description}</p>
            </div>

            {/* Macronutrients Overview */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-lg">Resumen Nutricional (por 100g)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {nutritionStats.slice(0, 4).map((stat, idx) => (
                    <div key={idx} className="bg-green-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-green-700">
                        {stat.value.toFixed(1)}
                        <span className="text-sm font-normal text-gray-600 ml-1">{stat.unit}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Nutrition */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Macronutrientes */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-lg">Macronutrientes</CardTitle>
              <CardDescription>por 100g</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {nutritionStats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">{stat.label}</span>
                      <span className="text-sm font-bold text-green-600">{stat.value.toFixed(1)}{stat.unit}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${Math.min((stat.value / 100) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Vitaminas */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="text-lg">Vitaminas</CardTitle>
              <CardDescription>por 100g</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vitamins.map((vit, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">{vit.label}</span>
                      <span className="text-sm font-bold text-blue-600">{vit.value.toFixed(1)}{vit.unit}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${Math.min((vit.value / 50) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Minerales */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle className="text-lg">Minerales</CardTitle>
              <CardDescription>por 100g</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {minerals.map((min, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">{min.label}</span>
                      <span className="text-sm font-bold text-orange-600">{min.value.toFixed(1)}{min.unit}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-orange-500 h-2 rounded-full"
                        style={{ width: `${Math.min((min.value / 200) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Molecules Section */}
        {molecules.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Moléculas Químicas Presentes</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {molecules.map(molecule => (
                <Link key={molecule.id} href={`/molecules/${molecule.id}`}>
                  <Card className="h-full hover:shadow-lg transition cursor-pointer border-purple-200">
                    <CardHeader>
                      <CardTitle className="text-base">{molecule.name}</CardTitle>
                      <CardDescription className="font-mono text-xs">{molecule.chemical_formula}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Concentración en este alimento</p>
                        <p className="text-lg font-bold text-purple-600">
                          {molecule.concentration_mg_per_100g.toFixed(2)} mg/100g
                        </p>
                      </div>
                      <div className="text-xs">
                        <p className="font-semibold text-gray-700 mb-2">Beneficios</p>
                        <p className="text-gray-600 line-clamp-3">{molecule.health_benefits}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Foods */}
        <div className="text-center py-8">
          <Link href="/foods">
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
              Ver Más Alimentos
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
