export interface BrandDefault {
  id: string
  name: string
}

export interface TypeDefault {
  id: string
  name: string
}

export const DEFAULT_BRANDS: BrandDefault[] = [
  { id: 'bambulab', name: 'BambuLab' },
  { id: 'esun', name: 'eSun' },
]

export const DEFAULT_TYPES: TypeDefault[] = [
  { id: 'basic', name: 'Basic' },
  { id: 'mate', name: 'Mate' },
  { id: 'translucent', name: 'Translucent' },
  { id: 'silk', name: 'Silk' },
]