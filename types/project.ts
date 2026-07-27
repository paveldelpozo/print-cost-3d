export interface ProjectData {
  name: string
  kwhPrice: number
  printerPower: number
  filamentPrice: number
  depreciation: number
  filamentWeight: number
  printHours: number
  printMinutes: number
  updatedAt: string
}

export interface CostBreakdown {
  filamentCost: number
  electricityCost: number
  depreciationCost: number
  totalCost: number
  totalHours: number
  totalMinutes: number
}

export interface DefaultsConfig {
  kwhPrice: number
  printerPower: number
  filamentPrice: number
  depreciation: number
}
