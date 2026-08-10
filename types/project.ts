export interface MaterialEntry {
  filamentId: string
  materialId?: string
  label: string
  weight: number
  pricePerKg: number
}

export interface PrinterProfile {
  id: string
  name: string
  power: number
  kwhPrice: number
  depreciation: number
  description: string
}

export interface Brand {
  id: string
  name: string
}

export interface FilamentType {
  id: string
  name: string
}

export interface FilamentPriceEntry {
  date: string
  price: number
  units: number
}

export interface Filament {
  id: string
  brand: string
  brandCode: string
  material: string
  type: string
  colorName: string
  colorHex: string
  reelWeight: number
  stock: number
  price: number
  link: string
  priceHistory: FilamentPriceEntry[]
}

export interface ProjectData {
  name: string
  printerId: string
  printerPower: number
  kwhPrice: number
  depreciation: number
  materials: MaterialEntry[]
  printHours: number
  printMinutes: number
  margin: number
  batchQuantity: number
  updatedAt: string
}

export interface CostBreakdown {
  filamentCost: number
  filamentBreakdown: { materialId: string; name: string; cost: number; weight: number }[]
  electricityCost: number
  depreciationCost: number
  totalCost: number
  totalHours: number
  totalMinutes: number
  totalCostWithMargin: number
  batchTotal: number
  batchTotalWithMargin: number
  unitPrice: number
  unitPriceWithMargin: number
}

export interface DefaultsConfig {
  printerId: string
  printerPower: number
  kwhPrice: number
  depreciation: number
  materials: MaterialEntry[]
}