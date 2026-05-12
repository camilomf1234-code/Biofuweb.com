'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/site-header'

interface Recipe {
  id: string
  title: string
  description: string
  servings: number
  preparation_time_minutes: number
  cooking_time_minutes: number
  difficulty_level: string
  category: string
  image_url: string
}

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Todos')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecipes = async () => {
      const supabase = createClient()
      const { data, error } = await supabase.from('recipes').select('*')
      if (error) {
        console.error('Error fetching recipes:', error)
      } else {
        setRecipes(data || [])
      }
      setLoading(false)
    }
    fetchRecipes()
  }, [])

  useEffect(() => {
    let result = recipes

    if (searchTerm) {
      result = result.filter(recipe =>
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedDifficulty !== 'Todos') {
      result = result.filter(recipe => recipe.difficulty_level === selectedDifficulty)
    }

    setFilteredRecipes(result)
  }, [searchTerm, selectedDifficulty, recipes])

  const difficulties = ['Todos', 'Fácil', 'Medio', 'Difícil']

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <SiteHeader currentPage="recipes" />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Recetas Saludables</h1>
          <p className="text-lg text-gray-600 mb-6">Descubre recetas nutritivas con análisis detallado de su composición química, beneficios para la salud y pasos para preparar</p>
          
          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-orange-200 bg-orange-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">👨‍🍳</div>
                <p className="font-semibold text-gray-900 mb-2">Instrucciones Paso a Paso</p>
                <p className="text-sm text-gray-600">Sigue instrucciones claras y detalladas para preparar cada receta</p>
              </CardContent>
            </Card>
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">⏱️</div>
                <p className="font-semibold text-gray-900 mb-2">Tiempos de Preparación</p>
                <p className="text-sm text-gray-600">Información clara de tiempos de preparación y cocción para cada receta</p>
              </CardContent>
            </Card>
            <Card className="border-green-200 bg-green-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">📈</div>
                <p className="font-semibold text-gray-900 mb-2">Análisis Nutricional</p>
                <p className="text-sm text-gray-600">Descubre el valor nutricional completo y los beneficios de cada receta</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <Input
            type="text"
            placeholder="Buscar receta..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Recipes by Difficulty Sections */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Cargando recetas...</p>
          </div>
        ) : filteredRecipes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No se encontraron recetas</p>
          </div>
        ) : (
          <div className="space-y-12">
            {difficulties.slice(1).map(difficulty => {
              const recipesByDifficulty = filteredRecipes.filter(r => r.difficulty_level === difficulty)
              if (recipesByDifficulty.length === 0) return null
              
              return (
                <section key={difficulty}>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className={`px-4 py-1 rounded-full text-white font-semibold ${
                      difficulty === 'Fácil' ? 'bg-green-500' : 
                      difficulty === 'Medio' ? 'bg-yellow-500' : 
                      'bg-red-500'
                    }`}>
                      {difficulty}
                    </span>
                    <span className="text-gray-500">({recipesByDifficulty.length} recetas)</span>
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recipesByDifficulty.map(recipe => (
                      <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                        <Card className="h-full hover:shadow-lg transition cursor-pointer border-orange-200">
                          <div className="w-full h-40 bg-gray-200 rounded-t-lg overflow-hidden">
                            {recipe.image_url && (
                              <img src={recipe.image_url} alt={recipe.title} className="w-full h-full object-cover" />
                            )}
                          </div>
                          <CardHeader>
                            <CardTitle>{recipe.title}</CardTitle>
                            <CardDescription className="text-xs">{recipe.category}</CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <p className="text-sm text-gray-600">{recipe.description}</p>
                            <div className="grid grid-cols-3 gap-2 text-xs">
                              <div className="bg-orange-50 p-2 rounded text-center">
                                <p className="font-semibold text-orange-700">⏱️ {recipe.preparation_time_minutes}m</p>
                                <p className="text-gray-600">prep</p>
                              </div>
                              <div className="bg-yellow-50 p-2 rounded text-center">
                                <p className="font-semibold text-yellow-700">🍳 {recipe.cooking_time_minutes}m</p>
                                <p className="text-gray-600">cook</p>
                              </div>
                              <div className="bg-green-50 p-2 rounded text-center">
                                <p className="font-semibold text-green-700">{recipe.servings} 👥</p>
                                <p className="text-gray-600">porciones</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
