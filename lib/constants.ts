export const STORAGE_KEYS = {
  PROJECTS: 'printCost3d_projects',
  DEFAULTS: 'printCost3d_defaults',
  PRINTER_PROFILES: 'printCost3d_printerProfiles',
  MATERIAL_PROFILES: 'printCost3d_materialProfiles',
  FILAMENTS: 'printCost3d_filaments',
  BRANDS: 'printCost3d_brands',
  TYPES: 'printCost3d_types',
} as const

export const DEFAULT_TARIFFS = {
  kwhPrice: 0.2154,
  printerPower: 0.2,
  filamentPrice: 20.0,
  depreciation: 0.2,
} as const
