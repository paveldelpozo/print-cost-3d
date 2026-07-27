export interface ProjectData {
  name: string
  kwhPrice: number
  printerPower: number
  filamentPrice: number
  depreciation: number
  filamentWeight: number
  printHours: number
  printMinutes: number
  margin: number
  batchQuantity: number
  updatedAt: string
}

export interface CostBreakdown {
  filamentCost: number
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
  kwhPrice: number
  printerPower: number
  filamentPrice: number
  depreciation: number
}
