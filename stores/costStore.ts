import { defineStore } from 'pinia'
import type { ProjectData, CostBreakdown, DefaultsConfig } from '~/types/project'

const STORAGE_KEY = 'printCost3d_projects'
const DEFAULTS_KEY = 'printCost3d_defaults'

export const useCostStore = defineStore('cost', () => {
  const projectName = ref('Soporte Auriculares V1')
  const kwhPrice = ref(0.2154)
  const printerPower = ref(0.2)
  const filamentPrice = ref(20.0)
  const depreciation = ref(0.2)
  const filamentWeight = ref(125)
  const printHours = ref(6)
  const printMinutes = ref(30)

  const breakdown = computed<CostBreakdown>(() => {
    const totalHours = printHours.value + printMinutes.value / 60
    const filamentCost = (filamentPrice.value / 1000) * filamentWeight.value
    const electricityCost = printerPower.value * totalHours * kwhPrice.value
    const depreciationCost = depreciation.value * totalHours
    const totalCost = filamentCost + electricityCost + depreciationCost

    return {
      filamentCost,
      electricityCost,
      depreciationCost,
      totalCost,
      totalHours: Math.floor(totalHours),
      totalMinutes: Math.round((totalHours % 1) * 60),
    }
  })

  const totalTimeDisplay = computed(() => {
    return `${breakdown.value.totalHours}h ${breakdown.value.totalMinutes}m`
  })

  function resetValues() {
    projectName.value = 'Nuevo Proyecto'
    kwhPrice.value = 0.2154
    printerPower.value = 0.2
    filamentPrice.value = 20.0
    depreciation.value = 0.2
    filamentWeight.value = 125
    printHours.value = 6
    printMinutes.value = 30
  }

  function saveProject(): string {
    const name = projectName.value.trim() || 'Proyecto sin nombre'
    const projectData: ProjectData = {
      name,
      kwhPrice: kwhPrice.value,
      printerPower: printerPower.value,
      filamentPrice: filamentPrice.value,
      depreciation: depreciation.value,
      filamentWeight: filamentWeight.value,
      printHours: printHours.value,
      printMinutes: printMinutes.value,
      updatedAt: new Date().toLocaleDateString(),
    }

    const saved: Record<string, ProjectData> = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '{}',
    )
    saved[name] = projectData
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    return name
  }

  function getSavedProjects(): Record<string, ProjectData> {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  }

  function loadProject(name: string): boolean {
    const saved = getSavedProjects()
    const proj = saved[name]
    if (!proj) return false

    projectName.value = proj.name
    kwhPrice.value = proj.kwhPrice
    printerPower.value = proj.printerPower
    filamentPrice.value = proj.filamentPrice
    depreciation.value = proj.depreciation
    filamentWeight.value = proj.filamentWeight
    printHours.value = proj.printHours
    printMinutes.value = proj.printMinutes
    return true
  }

  function deleteProject(name: string) {
    const saved = getSavedProjects()
    delete saved[name]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }

  function loadDefaults() {
    const saved: DefaultsConfig | null = JSON.parse(
      localStorage.getItem(DEFAULTS_KEY) || 'null',
    )
    if (saved) {
      kwhPrice.value = saved.kwhPrice
      printerPower.value = saved.printerPower
      filamentPrice.value = saved.filamentPrice
      depreciation.value = saved.depreciation
    }
  }

  function saveDefaults() {
    const config: DefaultsConfig = {
      kwhPrice: kwhPrice.value,
      printerPower: printerPower.value,
      filamentPrice: filamentPrice.value,
      depreciation: depreciation.value,
    }
    localStorage.setItem(DEFAULTS_KEY, JSON.stringify(config))
  }

  function applyProjectToForm(data: Partial<{
    kwhPrice: number
    printerPower: number
    filamentPrice: number
    depreciation: number
    filamentWeight: number
    printHours: number
    printMinutes: number
  }>) {
    if (data.kwhPrice !== undefined) kwhPrice.value = data.kwhPrice
    if (data.printerPower !== undefined) printerPower.value = data.printerPower
    if (data.filamentPrice !== undefined) filamentPrice.value = data.filamentPrice
    if (data.depreciation !== undefined) depreciation.value = data.depreciation
    if (data.filamentWeight !== undefined) filamentWeight.value = data.filamentWeight
    if (data.printHours !== undefined) printHours.value = data.printHours
    if (data.printMinutes !== undefined) printMinutes.value = data.printMinutes
  }

  return {
    projectName,
    kwhPrice,
    printerPower,
    filamentPrice,
    depreciation,
    filamentWeight,
    printHours,
    printMinutes,
    breakdown,
    totalTimeDisplay,
    resetValues,
    saveProject,
    getSavedProjects,
    loadProject,
    deleteProject,
    loadDefaults,
    saveDefaults,
    applyProjectToForm,
  }
})
