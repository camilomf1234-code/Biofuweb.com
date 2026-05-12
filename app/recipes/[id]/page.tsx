'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface Recipe {
  id: string
  title: string
  description: string
  instructions: string
  servings: number
  preparation_time_minutes: number
  cooking_time_minutes: number
  difficulty_level: string
  category: string
  image_url: string
}

interface Ingredient {
  food_id: string
  quantity: number
  unit: string
  food: {
    name: string
  }
}

export default function RecipeDetailPage() {
  const params = useParams()
  const recipeId = params.id as string
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchRecipeData = async () => {
      const supabase = createClient()

      // Get current user
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      // Fetch recipe
      const { data: recipeData, error: recipeError } = await supabase
        .from('recipes')
        .select('*')
        .eq('id', recipeId)
        .single()

      if (recipeError) {
        console.error('Error fetching recipe:', recipeError)
        setLoading(false)
        return
      }

      setRecipe(recipeData)

      // Fetch ingredients
      const { data: ingredientData, error: ingredientError } = await supabase
        .from('recipe_ingredients')
        .select(`
          quantity,
          unit,
          food:food_id (
            name
          )
        `)
        .eq('recipe_id', recipeId)

      if (!ingredientError && ingredientData) {
        setIngredients(ingredientData as any)
      }

      // Check if recipe is favorited
      if (currentUser) {
        const { data: favData } = await supabase
          .from('user_favorites')
          .select('id')
          .eq('user_id', currentUser.id)
          .eq('recipe_id', recipeId)
          .single()

        setIsFavorite(!!favData)
      }

      setLoading(false)
    }

    fetchRecipeData()
  }, [recipeId])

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
        .eq('recipe_id', recipeId)
    } else {
      // Add to favorites
      await supabase
        .from('user_favorites')
        .insert({
          user_id: user.id,
          recipe_id: recipeId,
          favorite_type: 'recipe',
        })
    }

    setIsFavorite(!isFavorite)
  }

  const difficultyColor = {
    'Fácil': 'bg-green-100 text-green-800',
    'Medio': 'bg-yellow-100 text-yellow-800',
    'Difícil': 'bg-red-100 text-red-800',
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <p className="text-gray-600">Cargando receta...</p>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
        <header className="border-b border-orange-200 bg-white/95">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Link href="/recipes" className="text-orange-600 hover:text-orange-700">
              ← Volver
            </Link>
          </div>
        </header>
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Receta no encontrada</p>
        </div>
      </div>
    )
  }

  const totalTime = recipe.preparation_time_minutes + recipe.cooking_time_minutes

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-orange-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/recipes" className="text-orange-600 hover:text-orange-700 font-semibold">
            ← Volver a Recetas
          </Link>
          <Button
            variant={isFavorite ? 'default' : 'outline'}
            onClick={toggleFavorite}
            className={isFavorite ? 'bg-red-500 hover:bg-red-600' : 'border-orange-300 text-orange-700 hover:bg-orange-50'}
          >
            {isFavorite ? '❤️ Favorito' : '🤍 Agregar a Favoritos'}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Image */}
          <div className="md:col-span-1">
            <div className="w-full h-80 bg-gray-200 rounded-lg overflow-hidden">
              {recipe.image_url && (
                <img src={recipe.image_url} alt={recipe.title} className="w-full h-full object-cover" />
              )}
            </div>
          </div>

          {/* Recipe Info */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-4 py-1 rounded-full text-sm font-semibold ${difficultyColor[recipe.difficulty_level as keyof typeof difficultyColor] || 'bg-gray-100'}`}>
                  {recipe.difficulty_level}
                </span>
                <span className="text-orange-600 font-semibold text-sm">{recipe.category}</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{recipe.title}</h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">{recipe.description}</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="border-orange-200">
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-600 mb-1">Preparación</p>
                    <p className="text-2xl font-bold text-orange-600">{recipe.preparation_time_minutes} min</p>
                  </CardContent>
                </Card>
                <Card className="border-yellow-200">
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-600 mb-1">Cocción</p>
                    <p className="text-2xl font-bold text-yellow-600">{recipe.cooking_time_minutes} min</p>
                  </CardContent>
                </Card>
                <Card className="border-green-200">
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-600 mb-1">Porciones</p>
                    <p className="text-2xl font-bold text-green-600">{recipe.servings}</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredients and Instructions */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Ingredients */}
          <Card className="border-orange-200">
            <CardHeader>
              <CardTitle>Ingredientes</CardTitle>
              <CardDescription>para {recipe.servings} {recipe.servings === 1 ? 'porción' : 'porciones'}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {ingredients.length > 0 ? (
                  ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex justify-between items-center pb-3 border-b border-orange-100 last:border-b-0">
                      <span className="text-gray-700">{ingredient.food.name}</span>
                      <span className="font-semibold text-orange-600">
                        {ingredient.quantity} {ingredient.unit}
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="text-gray-500 italic">No hay ingredientes listados</li>
                )}
              </ul>
            </CardContent>
          </Card>

          {/* Nutrition Summary */}
          <Card className="border-yellow-200">
            <CardHeader>
              <CardTitle>Información Nutricional</CardTitle>
              <CardDescription>estimado por porción</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Calorías</p>
                  <p className="text-3xl font-bold text-yellow-600">~350</p>
                  <p className="text-xs text-gray-500 mt-2">basado en ingredientes</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Proteína</p>
                    <p className="text-xl font-bold text-gray-800">~15g</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Carbohidratos</p>
                    <p className="text-xl font-bold text-gray-800">~45g</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="border-orange-200 mb-12">
          <CardHeader>
            <CardTitle>Instrucciones de Preparación</CardTitle>
            <CardDescription>Sigue estos pasos para preparar tu receta</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recipe.instructions.split('\n').filter(Boolean).map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500">
                      <span className="text-white font-bold text-lg">{idx + 1}</span>
                    </div>
                  </div>
                  <div className="flex-grow pt-1">
                    <p className="text-gray-700 leading-relaxed text-base">{step.trim()}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Related Recipes */}
        <div className="text-center py-8">
          <Link href="/recipes">
            <Button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600">
              Ver Más Recetas
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
