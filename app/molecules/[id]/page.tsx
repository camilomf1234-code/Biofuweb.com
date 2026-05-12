'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import dynamic from 'next/dynamic'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const Molecule3DViewer = dynamic(() => import('@/components/molecule-3d-viewer'), { ssr: false })

interface Molecule {
  id: string
  name: string
  chemical_formula: string
  molecular_weight: number
  description: string
  category: string
  health_benefits: string
  structure_smiles: string
  image_url: string
}

interface FoodWithMolecule {
  food_id: string
  concentration_mg_per_100g: number
  food: {
    name: string
  }
}

export default function MoleculeDetailPage() {
  const params = useParams()
  const moleculeId = params.id as string
  const [molecule, setMolecule] = useState<Molecule | null>(null)
  const [foodsContaining, setFoodsContaining] = useState<FoodWithMolecule[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const fetchMoleculeData = async () => {
      const supabase = createClient()

      // Get current user
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      // Fetch molecule
      const { data: moleculeData, error: moleculeError } = await supabase
        .from('molecules')
        .select('*')
        .eq('id', moleculeId)
        .single()

      if (moleculeError) {
        console.error('Error fetching molecule:', moleculeError)
        setLoading(false)
        return
      }

      setMolecule(moleculeData)

      // Fetch foods containing this molecule
      const { data: foodData, error: foodError } = await supabase
        .from('molecules_in_foods')
        .select(`
          concentration_mg_per_100g,
          food:food_id (
            name
          )
        `)
        .eq('molecule_id', moleculeId)

      if (!foodError && foodData) {
        setFoodsContaining(foodData as any)
      }

      setLoading(false)
    }

    fetchMoleculeData()
  }, [moleculeId])

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Vitaminas': 'bg-blue-100 text-blue-800',
      'Proteínas': 'bg-red-100 text-red-800',
      'Carbohidratos': 'bg-yellow-100 text-yellow-800',
      'Grasas': 'bg-orange-100 text-orange-800',
      'Minerales': 'bg-amber-100 text-amber-800',
      'Polifenoles': 'bg-purple-100 text-purple-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <p className="text-gray-600">Cargando molécula...</p>
      </div>
    )
  }

  if (!molecule) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
        <header className="border-b border-purple-200 bg-white/95">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <Link href="/molecules" className="text-purple-600 hover:text-purple-700">
              ← Volver
            </Link>
          </div>
        </header>
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-gray-600">Molécula no encontrada</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-purple-200 bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/molecules" className="text-purple-600 hover:text-purple-700 font-semibold">
            ← Volver a Moléculas
          </Link>
          <Link href="/favorites">
            <Button variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-50">
              📋 Ir a Favoritos
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Molecular Structure - 3D Viewer */}
          <div className="md:col-span-1">
            <Molecule3DViewer moleculeName={molecule.name} chemicalFormula={molecule.chemical_formula} />
            {molecule.structure_smiles && (
              <Card className="mt-4 border-purple-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">SMILES</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-mono text-xs text-purple-600 break-all">{molecule.structure_smiles}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Molecule Info */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <div className="mb-4">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getCategoryColor(molecule.category)}`}>
                  {molecule.category}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{molecule.name}</h1>
              <p className="font-mono text-2xl text-purple-600 mb-4">{molecule.chemical_formula}</p>
              <p className="text-gray-700 text-lg leading-relaxed">{molecule.description}</p>
            </div>

            {/* Key Properties */}
            <Card className="border-purple-200">
              <CardHeader>
                <CardTitle className="text-lg">Propiedades Químicas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Peso Molecular</p>
                    <p className="text-2xl font-bold text-purple-700">
                      {molecule.molecular_weight.toFixed(2)}
                      <span className="text-sm font-normal text-gray-600 ml-1">g/mol</span>
                    </p>
                  </div>
                  <div className="bg-pink-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Categoría</p>
                    <p className="text-xl font-bold text-pink-700">{molecule.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Health Benefits */}
        <Card className="border-purple-200 mb-12">
          <CardHeader>
            <CardTitle>Beneficios para la Salud</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed text-lg">
              {molecule.health_benefits}
            </p>
          </CardContent>
        </Card>

        {/* Foods Containing This Molecule */}
        {foodsContaining.length > 0 && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Alimentos que Contienen Esta Molécula</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {foodsContaining.map((item, idx) => (
                <Link key={idx} href={`/foods`}>
                  <Card className="h-full hover:shadow-lg transition cursor-pointer border-green-200">
                    <CardHeader>
                      <CardTitle className="text-lg">{item.food.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="bg-green-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 mb-2">Concentración</p>
                          <p className="text-2xl font-bold text-green-700">
                            {item.concentration_mg_per_100g.toFixed(2)}
                            <span className="text-sm font-normal text-gray-600 ml-1">mg/100g</span>
                          </p>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className="bg-green-500 h-3 rounded-full"
                            style={{ width: `${Math.min((item.concentration_mg_per_100g / 1000) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back to Molecules */}
        <div className="text-center py-8">
          <Link href="/molecules">
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
              Ver Más Moléculas
            </Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
