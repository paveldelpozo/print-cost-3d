import type { CostBreakdown } from '~/types/project'

export interface CostInputs {
  filamentPrice: number
  filamentWeight: number
  printerPower: number
  kwhPrice: number
  depreciation: number
  printHours: number
  printMinutes: number
}

export function calculateCosts(inputs: CostInputs): CostBreakdown {
  const totalHours = inputs.printHours + inputs.printMinutes / 60
  const filamentCost = (inputs.filamentPrice / 1000) * inputs.filamentWeight
  const electricityCost = inputs.printerPower * totalHours * inputs.kwhPrice
  const depreciationCost = inputs.depreciation * totalHours
  const totalCost = filamentCost + electricityCost + depreciationCost

  return {
    filamentCost,
    electricityCost,
    depreciationCost,
    totalCost,
    totalHours: Math.floor(totalHours),
    totalMinutes: Math.round((totalHours % 1) * 60),
  }
}
