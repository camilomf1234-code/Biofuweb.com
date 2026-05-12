'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/site-header'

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
  image_url: string
}

export default function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>([])
  const [filteredFoods, setFilteredFoods] = useState<Food[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFoods = async () => {
      const supabase = createClient()
      const { data, error } = await supabase.from('foods').select('*')
      if (error) {
        console.error('Error fetching foods:', error)
      } else {
        setFoods(data || [])
      }
      setLoading(false)
    }
    fetchFoods()
  }, [])

  useEffect(() => {
    let result = foods

    if (searchTerm) {
      result = result.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'Todos') {
      result = result.filter(food => food.category === selectedCategory)
    }

    setFilteredFoods(result)
  }, [searchTerm, selectedCategory, foods])

  const categories = ['Todos', ...new Set(foods.map(f => f.category))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <SiteHeader currentPage="foods" />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explorador de Alimentos</h1>
          <p className="text-lg text-gray-600 mb-6">Descubre la composición nutricional de más de 1000 alimentos con información detallada sobre macronutrientes, vitaminas y minerales</p>
          
          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">📊</div>
                <p className="font-semibold text-gray-900 mb-2">Datos Completos</p>
                <p className="text-sm text-gray-600">Información detallada de calorías, proteínas, carbohidratos, grasas y fibra de cada alimento</p>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">💊</div>
                <p className="font-semibold text-gray-900 mb-2">Vitaminas y Minerales</p>
                <p className="text-sm text-gray-600">Descubre el contenido de vitamina C, A, calcio, hierro, potasio y más</p>
              </CardContent>
            </Card>
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">🔬</div>
                <p className="font-semibold text-gray-900 mb-2">Moléculas Químicas</p>
                <p className="text-sm text-gray-600">Conecta cada alimento con sus moléculas químicas y componentes fundamentales</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <Input
            type="text"
            placeholder="Buscar alimento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? 'bg-gradient-to-r from-green-600 to-blue-600' : ''}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Foods Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Cargando alimentos...</p>
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No se encontraron alimentos</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFoods.map(food => (
              <Link key={food.id} href={`/foods/${food.id}`}>
                <Card className="h-full hover:shadow-lg transition cursor-pointer border-green-200 overflow-hidden">
                  <div className="relative w-full h-48 bg-gradient-to-br from-green-100 to-blue-100">
                    {food.image_url ? (
                      <Image 
                        src={food.image_url} 
                        alt={food.name}
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        priority={false}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <p className="text-sm">No hay imagen</p>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{food.name}</CardTitle>
                    <CardDescription className="text-xs">{food.scientific_name}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm text-gray-600">{food.description}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-green-50 p-2 rounded">
                        <p className="font-semibold text-green-700">{food.calories_per_100g} kcal</p>
                        <p className="text-gray-600">por 100g</p>
                      </div>
                      <div className="bg-blue-50 p-2 rounded">
                        <p className="font-semibold text-blue-700">{food.protein_g}g</p>
                        <p className="text-gray-600">proteína</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
