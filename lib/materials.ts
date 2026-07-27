export interface Material {
  id: string
  name: string
  pricePerKg: number
  density: number
  description: string
}

export const MATERIALS: Material[] = [
  { id: 'pla', name: 'PLA', pricePerKg: 20, density: 1.24, description: 'El estándar, fácil de imprimir' },
  { id: 'petg', name: 'PETG', pricePerKg: 25, density: 1.27, description: 'Resistente y duradero' },
  { id: 'abs', name: 'ABS', pricePerKg: 22, density: 1.04, description: 'Alta temperatura, requiere cama caliente' },
  { id: 'tpu', name: 'TPU', pricePerKg: 30, density: 1.21, description: 'Flexible y elástico' },
  { id: 'asa', name: 'ASA', pricePerKg: 28, density: 1.05, description: 'Resistente a rayos UV' },
  { id: 'nylon', name: 'Nylon', pricePerKg: 35, density: 1.13, description: 'Resistente al desgaste' },
  { id: 'pc', name: 'Policarbonato', pricePerKg: 40, density: 1.2, description: 'Alta resistencia mecánica' },
  { id: 'wood', name: 'Madera', pricePerKg: 30, density: 1.15, description: 'Acabado estético de madera' },
  { id: 'carbon', name: 'Fibra de Carbono', pricePerKg: 45, density: 1.08, description: 'Rígido y ligero' },
  { id: 'custom', name: 'Otro / Personalizado', pricePerKg: 20, density: 1.24, description: 'Introduce tu propio precio' },
]

export function getMaterial(id: string): Material | undefined {
  return MATERIALS.find(m => m.id === id)
}
