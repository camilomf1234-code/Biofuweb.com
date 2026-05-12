'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { SiteHeader } from '@/components/site-header'

interface Molecule {
  id: string
  name: string
  chemical_formula: string
  molecular_weight: number
  description: string
  category: string
  health_benefits: string
  image_url: string
}

export default function MoleculesPage() {
  const [molecules, setMolecules] = useState<Molecule[]>([])
  const [filteredMolecules, setFilteredMolecules] = useState<Molecule[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMolecules = async () => {
      const supabase = createClient()
      const { data, error } = await supabase.from('molecules').select('*')
      if (error) {
        console.error('Error fetching molecules:', error)
      } else {
        setMolecules(data || [])
      }
      setLoading(false)
    }
    fetchMolecules()
  }, [])

  useEffect(() => {
    let result = molecules

    if (searchTerm) {
      result = result.filter(mol =>
        mol.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mol.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedCategory !== 'Todos') {
      result = result.filter(mol => mol.category === selectedCategory)
    }

    setFilteredMolecules(result)
  }, [searchTerm, selectedCategory, molecules])

  const categories = ['Todos', ...new Set(molecules.map(m => m.category))]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <SiteHeader currentPage="molecules" />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Moléculas Químicas</h1>
          <p className="text-lg text-gray-600 mb-6">Explora la estructura molecular de nutrientes, vitaminas y componentes químicos de los alimentos con visualización interactiva en 3D</p>
          
          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-purple-200 bg-purple-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">🧪</div>
                <p className="font-semibold text-gray-900 mb-2">Estructuras Químicas</p>
                <p className="text-sm text-gray-600">Visualiza la fórmula química y estructura 3D de cada molécula importante</p>
              </CardContent>
            </Card>
            <Card className="border-pink-200 bg-pink-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">📐</div>
                <p className="font-semibold text-gray-900 mb-2">Propiedades Moleculares</p>
                <p className="text-sm text-gray-600">Descubre el peso molecular, fórmula y características químicas de cada sustancia</p>
              </CardContent>
            </Card>
            <Card className="border-indigo-200 bg-indigo-50">
              <CardContent className="pt-6">
                <div className="text-3xl mb-3">💪</div>
                <p className="font-semibold text-gray-900 mb-2">Beneficios de Salud</p>
                <p className="text-sm text-gray-600">Comprende los beneficios para la salud y función biológica de cada molécula</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <Input
            type="text"
            placeholder="Buscar molécula..."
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
                className={selectedCategory === category ? 'bg-gradient-to-r from-purple-600 to-pink-600' : ''}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Molecules Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Cargando moléculas...</p>
          </div>
        ) : filteredMolecules.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No se encontraron moléculas</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMolecules.map(molecule => (
              <Link key={molecule.id} href={`/molecules/${molecule.id}`}>
                <Card className="h-full hover:shadow-lg transition cursor-pointer border-purple-200">
                  <div className="w-full h-40 bg-gradient-to-br from-purple-100 to-pink-100 rounded-t-lg overflow-hidden flex items-center justify-center">
                    {molecule.image_url && (
                      <img src={molecule.image_url} alt={molecule.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{molecule.name}</CardTitle>
                    <CardDescription className="font-mono text-sm text-purple-700">{molecule.chemical_formula}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-gray-600">{molecule.description}</p>
                    <div className="space-y-2">
                      <div className="text-xs">
                        <p className="font-semibold text-purple-700">Peso Molecular</p>
                        <p className="text-gray-600">{molecule.molecular_weight} g/mol</p>
                      </div>
                      <div className="text-xs bg-purple-50 p-2 rounded">
                        <p className="font-semibold text-purple-700">Beneficios</p>
                        <p className="text-gray-600 line-clamp-2">{molecule.health_benefits}</p>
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
