import { MATERIALS } from '~/lib/materials'
import type { CostBreakdown, MaterialEntry } from '~/types/project'

export interface CostInputs {
  materials: MaterialEntry[]
  printerPower: number
  kwhPrice: number
  depreciation: number
  printHours: number
  printMinutes: number
  margin: number
  batchQuantity: number
}

export function calculateCosts(inputs: CostInputs): CostBreakdown {
  const totalHours = inputs.printHours + inputs.printMinutes / 60

  let totalFilamentCost = 0
  const filamentBreakdown = inputs.materials.map((m) => {
    const cost = (m.pricePerKg / 1000) * m.weight
    totalFilamentCost += cost
    const mat = MATERIALS.find(p => p.id === m.materialId)
    return {
      materialId: m.materialId ?? '',
      name: m.label || mat?.name || m.materialId,
      cost,
      weight: m.weight,
    }
  })

  const electricityCost = inputs.printerPower * totalHours * inputs.kwhPrice
  const depreciationCost = inputs.depreciation * totalHours
  const totalCost = totalFilamentCost + electricityCost + depreciationCost

  const marginMultiplier = 1 + inputs.margin / 100
  const totalCostWithMargin = totalCost * marginMultiplier

  const qty = Math.max(1, inputs.batchQuantity)
  const batchTotal = totalCost * qty
  const batchTotalWithMargin = totalCostWithMargin * qty

  return {
    filamentCost: totalFilamentCost,
    filamentBreakdown,
    electricityCost,
    depreciationCost,
    totalCost,
    totalHours: Math.floor(totalHours),
    totalMinutes: Math.round((totalHours % 1) * 60),
    totalCostWithMargin,
    batchTotal,
    batchTotalWithMargin,
    unitPrice: totalCost,
    unitPriceWithMargin: totalCostWithMargin,
  }
}
