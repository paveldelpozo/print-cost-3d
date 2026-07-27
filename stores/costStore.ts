import { defineStore } from 'pinia'
import type { ProjectData, DefaultsConfig } from '~/types/project'
import { calculateCosts } from '~/lib/calculator'
import { sanitizeInput } from '~/lib/validators'
import { STORAGE_KEYS, DEFAULT_TARIFFS } from '~/lib/constants'
import { MATERIALS } from '~/lib/materials'
import { PRINTERS } from '~/lib/printers'

export const useCostStore = defineStore('cost', () => {
  const projectName = ref('Soporte Auriculares V1')
  const kwhPrice = ref(DEFAULT_TARIFFS.kwhPrice)
  const printerPower = ref(DEFAULT_TARIFFS.printerPower)
  const filamentPrice = ref(DEFAULT_TARIFFS.filamentPrice)
  const depreciation = ref(DEFAULT_TARIFFS.depreciation)
  const filamentWeight = ref(125)
  const printHours = ref(6)
  const printMinutes = ref(30)
  const margin = ref(20)
  const batchQuantity = ref(1)

  watch(filamentWeight, v => { filamentWeight.value = sanitizeInput(v, 0, 99999) })
  watch(printHours, v => { printHours.value = sanitizeInput(v, 0, 9999) })
  watch(printMinutes, v => { printMinutes.value = sanitizeInput(v, 0, 59) })
  watch(kwhPrice, v => { kwhPrice.value = sanitizeInput(v, 0, 10) })
  watch(printerPower, v => { printerPower.value = sanitizeInput(v, 0, 10) })
  watch(filamentPrice, v => { filamentPrice.value = sanitizeInput(v, 0, 999) })
  watch(depreciation, v => { depreciation.value = sanitizeInput(v, 0, 100) })
  watch(margin, v => { margin.value = sanitizeInput(v, 0, 1000) })
  watch(batchQuantity, v => { batchQuantity.value = sanitizeInput(v, 1, 99999) })
  const selectedMaterial = ref<string>('pla')

  const selectedPrinter = ref<string>('ender3')

  function setMaterial(id: string) {
    selectedMaterial.value = id
    const mat = MATERIALS.find(m => m.id === id)
    if (mat) {
      filamentPrice.value = mat.pricePerKg
    }
  }

  function setPrinter(id: string) {
    selectedPrinter.value = id
    const p = PRINTERS.find(p => p.id === id)
    if (p) {
      printerPower.value = p.power
      kwhPrice.value = p.kwhPrice
    }
  }

  const breakdown = computed(() => calculateCosts({
    filamentPrice: filamentPrice.value,
    filamentWeight: filamentWeight.value,
    printerPower: printerPower.value,
    kwhPrice: kwhPrice.value,
    depreciation: depreciation.value,
    printHours: printHours.value,
    printMinutes: printMinutes.value,
    margin: margin.value,
    batchQuantity: batchQuantity.value,
  }))

  const totalTimeDisplay = computed(() => {
    return `${breakdown.value.totalHours}h ${breakdown.value.totalMinutes}m`
  })

  function resetValues() {
    projectName.value = 'Nuevo Proyecto'
    kwhPrice.value = DEFAULT_TARIFFS.kwhPrice
    printerPower.value = DEFAULT_TARIFFS.printerPower
    filamentPrice.value = DEFAULT_TARIFFS.filamentPrice
    depreciation.value = DEFAULT_TARIFFS.depreciation
    filamentWeight.value = 125
    printHours.value = 6
    printMinutes.value = 30
    margin.value = 20
    batchQuantity.value = 1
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
      margin: margin.value,
      batchQuantity: batchQuantity.value,
      updatedAt: new Date().toLocaleDateString(),
    }

    const saved: Record<string, ProjectData> = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.PROJECTS) || '{}',
    )
    saved[name] = projectData
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(saved))
    return name
  }

  function getSavedProjects(): Record<string, ProjectData> {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '{}')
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
    margin.value = proj.margin ?? 20
    batchQuantity.value = proj.batchQuantity ?? 1
    return true
  }

  function deleteProject(name: string) {
    const saved = getSavedProjects()
    delete saved[name]
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(saved))
  }

  function importProjects(data: Record<string, ProjectData>) {
    const saved = getSavedProjects()
    Object.assign(saved, data)
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(saved))
  }

  function exportAllProjects(): string {
    return JSON.stringify(getSavedProjects(), null, 2)
  }

  function loadDefaults() {
    const saved: DefaultsConfig | null = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.DEFAULTS) || 'null',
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
    localStorage.setItem(STORAGE_KEYS.DEFAULTS, JSON.stringify(config))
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
    margin,
    batchQuantity,
    selectedMaterial,
    setMaterial,
    selectedPrinter,
    setPrinter,
    breakdown,
    totalTimeDisplay,
    resetValues,
    saveProject,
    getSavedProjects,
    loadProject,
    deleteProject,
    importProjects,
    exportAllProjects,
    loadDefaults,
    saveDefaults,
  }
})
