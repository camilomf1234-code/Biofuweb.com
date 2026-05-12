'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

interface Molecule3DViewerProps {
  moleculeName: string
  chemicalFormula: string
}

// Atomic structure data for different molecules
const moleculeStructures: Record<string, Array<{ element: string; x: number; y: number; z: number }>> = {
  'C6H8O6': [ // Vitamina C
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1.4, y: 0, z: 0 },
    { element: 'C', x: 2.1, y: 1.2, z: 0 },
    { element: 'C', x: 1.4, y: 2.4, z: 0 },
    { element: 'O', x: 0, y: 2.4, z: 0 },
    { element: 'O', x: -0.7, y: 1.2, z: 0 },
    { element: 'O', x: 2.8, y: 2.4, z: 0 },
    { element: 'H', x: -0.5, y: -0.8, z: 0 },
    { element: 'H', x: 0.5, y: -0.8, z: 0 },
  ],
  'C20H30O': [ // Vitamina A
    { element: 'C', x: -4, y: 0, z: 0 },
    { element: 'C', x: -3, y: 0, z: 0 },
    { element: 'C', x: -2, y: 0, z: 0 },
    { element: 'C', x: -1, y: 0, z: 0 },
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1, y: 0, z: 0 },
    { element: 'C', x: 2, y: 0, z: 0 },
    { element: 'C', x: 3, y: 0, z: 0 },
    { element: 'O', x: 4, y: 0, z: 0 },
    { element: 'H', x: 0, y: 0.8, z: 0 },
  ],
  'C6H12O6': [ // Glucosa
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1.2, y: 0.7, z: 0 },
    { element: 'C', x: 1.2, y: 2.1, z: 0 },
    { element: 'C', x: 0, y: 2.8, z: 0 },
    { element: 'C', x: -1.2, y: 2.1, z: 0 },
    { element: 'C', x: -1.2, y: 0.7, z: 0 },
    { element: 'O', x: 0, y: -1.2, z: 0 },
    { element: 'O', x: 2.4, y: 1.4, z: 0 },
    { element: 'H', x: 2.4, y: 2.8, z: 0 },
    { element: 'H', x: -2.4, y: 1.4, z: 0 },
  ],
  'C20H32O2': [ // Omega-3
    { element: 'C', x: -3, y: 0, z: 0 },
    { element: 'C', x: -2, y: 0, z: 0 },
    { element: 'C', x: -1, y: 0, z: 0 },
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1, y: 0, z: 0 },
    { element: 'C', x: 2, y: 0, z: 0 },
    { element: 'C', x: 3, y: 0, z: 0 },
    { element: 'O', x: 4, y: 0, z: 0 },
    { element: 'O', x: 4.5, y: -0.8, z: 0 },
  ],
  'C15H11O6': [ // Antocianinas
    { element: 'C', x: 0, y: 0, z: 0 },
    { element: 'C', x: 1, y: 0, z: 0 },
    { element: 'C', x: 1.5, y: 0.9, z: 0 },
    { element: 'C', x: 1, y: 1.8, z: 0 },
    { element: 'C', x: 0, y: 1.8, z: 0 },
    { element: 'C', x: -0.5, y: 0.9, z: 0 },
    { element: 'O', x: 2.5, y: 0.9, z: 0 },
    { element: 'O', x: -0.5, y: -0.9, z: 0 },
  ],
  'Ca': [
    { element: 'Ca', x: 0, y: 0, z: 0 },
  ],
  'Fe': [
    { element: 'Fe', x: 0, y: 0, z: 0 },
  ],
  'K': [
    { element: 'K', x: 0, y: 0, z: 0 },
  ],
}

const atomColors: Record<string, string> = {
  'H': '#FFFFFF',
  'C': '#666666',
  'N': '#3050F8',
  'O': '#FF0000',
  'S': '#FFFF30',
  'P': '#FF9500',
  'Ca': '#3DFF00',
  'Fe': '#E066FF',
  'K': '#FF00FF',
}

const atomSizes: Record<string, number> = {
  'H': 0.25,
  'C': 0.4,
  'N': 0.35,
  'O': 0.37,
  'S': 0.43,
  'P': 0.45,
  'Ca': 0.55,
  'Fe': 0.5,
  'K': 0.58,
}

function Atom({ element, position }: { element: string; position: [number, number, number] }) {
  const color = atomColors[element] || '#888888'
  const size = atomSizes[element] || 0.35

  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshPhongMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.2}
        shininess={100}
      />
    </mesh>
  )
}

function Bond({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const points = [start, end]
  const geometry = new THREE.BufferGeometry().setFromPoints(points)
  
  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#AAAAAA" linewidth={2} />
    </line>
  )
}

function MoleculeContent({ moleculeName, chemicalFormula }: { moleculeName: string; chemicalFormula: string }) {
  const structure = moleculeStructures[chemicalFormula] || moleculeStructures['C6H12O6']

  return (
    <>
      {/* Render atoms */}
      {structure.map((atom, idx) => (
        <Atom key={`atom-${idx}`} element={atom.element} position={[atom.x, atom.y, atom.z]} />
      ))}

      {/* Render bonds */}
      {structure.map((atom1, i) =>
        structure.slice(i + 1).map((atom2, j) => {
          const distance = Math.sqrt(
            (atom1.x - atom2.x) ** 2 + (atom1.y - atom2.y) ** 2 + (atom1.z - atom2.z) ** 2
          )
          if (distance < 1.7 && distance > 0.1) {
            return (
              <Bond
                key={`bond-${i}-${i + j + 1}`}
                start={[atom1.x, atom1.y, atom1.z]}
                end={[atom2.x, atom2.y, atom2.z]}
              />
            )
          }
          return null
        })
      )}
    </>
  )
}

export default function Molecule3DViewer({ moleculeName, chemicalFormula }: Molecule3DViewerProps) {
  return (
    <div className="w-full h-80 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-lg overflow-hidden relative">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} />
        
        <OrbitControls 
          autoRotate 
          autoRotateSpeed={3}
          enableZoom={true}
          enablePan={true}
          zoomSpeed={1.5}
        />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#FFFFFF" />
        <pointLight position={[-10, -10, 10]} intensity={0.8} color="#8B5CF6" />
        <pointLight position={[0, 0, 5]} intensity={0.6} color="#EC4899" />

        {/* Molecule */}
        <MoleculeContent moleculeName={moleculeName} chemicalFormula={chemicalFormula} />

        {/* Grid */}
        <gridHelper args={[20, 20]} position={[0, -4, 0]} />
      </Canvas>

      {/* Info Overlay */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-4 py-3 rounded-lg z-10">
        <p className="text-white font-bold text-sm">{moleculeName}</p>
        <p className="text-purple-300 text-xs font-mono">{chemicalFormula}</p>
      </div>

      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-3 py-2 rounded text-xs text-gray-300 z-10">
        <p className="font-semibold mb-1">Controles:</p>
        <p>🖱️ Arrastra para rotar</p>
        <p>🔄 Auto-rotación activa</p>
        <p>⚙️ Scroll para zoom</p>
      </div>
    </div>
  )
}
