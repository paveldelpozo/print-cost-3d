import { defineStore } from 'pinia'
import type {
  ProjectData,
  DefaultsConfig,
  MaterialEntry,
  PrinterProfile,
  Filament,
  FilamentPriceEntry,
  Brand,
  FilamentType,
} from '~/types/project'
import { calculateCosts } from '~/lib/calculator'
import { sanitizeInput } from '~/lib/validators'
import { STORAGE_KEYS, DEFAULT_TARIFFS } from '~/lib/constants'
import { MATERIALS as FALLBACK_MATERIALS } from '~/lib/materials'
import { PRINTERS as FALLBACK_PRINTERS } from '~/lib/printers'
import { DEFAULT_BRANDS, DEFAULT_TYPES } from '~/lib/filaments'
import type { Material } from '~/lib/materials'

const PRINTER_PROFILES_KEY = STORAGE_KEYS.PRINTER_PROFILES
const MATERIAL_PROFILES_KEY = STORAGE_KEYS.MATERIAL_PROFILES

const FILAMENTS_KEY = STORAGE_KEYS.FILAMENTS
const BRANDS_KEY = STORAGE_KEYS.BRANDS
const TYPES_KEY = STORAGE_KEYS.TYPES

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function normalizeMaterial(m: Partial<MaterialEntry>): MaterialEntry {
  const fallback = FALLBACK_MATERIALS.find(mat => mat.id === m.materialId)
  return {
    filamentId: m.filamentId ?? '',
    materialId: m.materialId ?? fallback?.id ?? 'pla',
    label: m.label || fallback?.name || 'PLA',
    weight: m.weight ?? 125,
    pricePerKg: m.pricePerKg ?? fallback?.pricePerKg ?? 20,
  }
}

export const useCostStore = defineStore('cost', () => {
  const projectName = ref('Soporte Auriculares V1')
  const printerPower = ref(DEFAULT_TARIFFS.printerPower)
  const kwhPrice = ref(DEFAULT_TARIFFS.kwhPrice)
  const depreciation = ref(DEFAULT_TARIFFS.depreciation)
  const printHours = ref(6)
  const printMinutes = ref(30)
  const margin = ref(20)
  const batchQuantity = ref(1)

  const materials = ref<MaterialEntry[]>([
    { filamentId: '', materialId: 'pla', label: 'PLA', weight: 125, pricePerKg: 20 },
  ])

  const selectedPrinterId = ref<string>('ender3')
  const printerProfiles = ref<PrinterProfile[]>([])
  const materialProfiles = ref<Material[]>([])
  const filaments = ref<Filament[]>([])
  const brands = ref<Brand[]>([])
  const types = ref<FilamentType[]>([])

  function initPrinterProfiles() {
    const saved = localStorage.getItem(PRINTER_PROFILES_KEY)
    if (saved) {
      try {
        printerProfiles.value = JSON.parse(saved)
        return
      } catch { /* fall through */ }
    }
    printerProfiles.value = FALLBACK_PRINTERS.map(p => ({
      ...p,
      depreciation: DEFAULT_TARIFFS.depreciation,
    }))
  }

  function savePrinterProfiles() {
    localStorage.setItem(PRINTER_PROFILES_KEY, JSON.stringify(printerProfiles.value))
  }

  function addPrinterProfile(profile: PrinterProfile) {
    printerProfiles.value.push(profile)
    savePrinterProfiles()
  }

  function updatePrinterProfile(id: string, data: Partial<PrinterProfile>) {
    const idx = printerProfiles.value.findIndex(p => p.id === id)
    if (idx !== -1) {
      printerProfiles.value[idx] = { ...printerProfiles.value[idx], ...data }
      savePrinterProfiles()
    }
  }

  function removePrinterProfile(id: string) {
    printerProfiles.value = printerProfiles.value.filter(p => p.id !== id)
    savePrinterProfiles()
  }

  function initMaterialProfiles() {
    const saved = localStorage.getItem(MATERIAL_PROFILES_KEY)
    if (saved) {
      try {
        materialProfiles.value = JSON.parse(saved)
        return
      } catch { /* fall through */ }
    }
    materialProfiles.value = [...FALLBACK_MATERIALS]
  }

  function saveMaterialProfiles() {
    localStorage.setItem(MATERIAL_PROFILES_KEY, JSON.stringify(materialProfiles.value))
  }

  function addMaterialProfile(mat: Material) {
    materialProfiles.value.push(mat)
    saveMaterialProfiles()
  }

  function updateMaterialProfile(id: string, data: Partial<Material>) {
    const idx = materialProfiles.value.findIndex(m => m.id === id)
    if (idx !== -1) {
      materialProfiles.value[idx] = { ...materialProfiles.value[idx], ...data }
      saveMaterialProfiles()
    }
  }

  function removeMaterialProfile(id: string) {
    materialProfiles.value = materialProfiles.value.filter(m => m.id !== id)
    saveMaterialProfiles()
  }

  function initFilamentData() {
    const savedFilaments = localStorage.getItem(FILAMENTS_KEY)
    filaments.value = savedFilaments ? safeParse(savedFilaments, []) : []

    const savedBrands = localStorage.getItem(BRANDS_KEY)
    brands.value = savedBrands ? safeParse(savedBrands, []) : [...DEFAULT_BRANDS]

    const savedTypes = localStorage.getItem(TYPES_KEY)
    types.value = savedTypes ? safeParse(savedTypes, []) : [...DEFAULT_TYPES]
  }

  function saveFilaments() {
    localStorage.setItem(FILAMENTS_KEY, JSON.stringify(filaments.value))
  }

  function saveBrands() {
    localStorage.setItem(BRANDS_KEY, JSON.stringify(brands.value))
  }

  function saveTypes() {
    localStorage.setItem(TYPES_KEY, JSON.stringify(types.value))
  }

  function addFilament(fil: Filament) {
    filaments.value.push(fil)
    saveFilaments()
  }

  function updateFilament(id: string, data: Partial<Filament>) {
    const idx = filaments.value.findIndex(f => f.id === id)
    if (idx !== -1) {
      filaments.value[idx] = { ...filaments.value[idx], ...data }
      saveFilaments()
    }
  }

  function removeFilament(id: string) {
    filaments.value = filaments.value.filter(f => f.id !== id)
    saveFilaments()
  }

  function addStock(id: string, units: number, price: number) {
    const fil = filaments.value.find(f => f.id === id)
    if (fil) {
      fil.stock += Math.max(0, units) * fil.reelWeight
      const entry: FilamentPriceEntry = {
        date: new Date().toISOString(),
        price: Math.max(0, price),
        units: Math.max(0, units),
      }
      fil.priceHistory = fil.priceHistory || []
      fil.priceHistory.push(entry)
      fil.price = Math.max(0, price)
      saveFilaments()
    }
  }

  function deductStock(id: string, grams: number) {
    const fil = filaments.value.find(f => f.id === id)
    if (fil) {
      fil.stock = Math.max(0, fil.stock - Math.max(0, grams))
      saveFilaments()
    }
  }

  function addBrand(brand: Brand) {
    brands.value.push(brand)
    saveBrands()
  }

  function updateBrand(id: string, data: Partial<Brand>) {
    const idx = brands.value.findIndex(b => b.id === id)
    if (idx !== -1) {
      brands.value[idx] = { ...brands.value[idx], ...data }
      saveBrands()
    }
  }

  function removeBrand(id: string) {
    brands.value = brands.value.filter(b => b.id !== id)
    saveBrands()
  }

  function addType(filamentType: FilamentType) {
    types.value.push(filamentType)
    saveTypes()
  }

  function updateType(id: string, data: Partial<FilamentType>) {
    const idx = types.value.findIndex(t => t.id === id)
    if (idx !== -1) {
      types.value[idx] = { ...types.value[idx], ...data }
      saveTypes()
    }
  }

  function removeType(id: string) {
    types.value = types.value.filter(t => t.id !== id)
    saveTypes()
  }

  function filamentDisplay(fil: Filament): string {
    const brand = brands.value.find(b => b.id === fil.brand)
    const material = materialProfiles.value.find(m => m.id === fil.material)
    return [brand?.name ?? fil.brandCode, material?.name ?? fil.material, fil.colorName].filter(Boolean).join(' ')
  }

  function addMaterial(mat?: Partial<MaterialEntry>) {
    const list = materialProfiles.value.length > 0 ? materialProfiles.value : FALLBACK_MATERIALS
    const first = list[0]
    materials.value.push({
      filamentId: mat?.filamentId ?? '',
      materialId: mat?.materialId ?? first.id,
      label: mat?.label ?? first.name,
      weight: mat?.weight ?? 100,
      pricePerKg: mat?.pricePerKg ?? first.pricePerKg,
    })
  }

  function removeMaterial(index: number) {
    if (materials.value.length > 1) {
      materials.value.splice(index, 1)
    }
  }

  function updateMaterial(index: number, data: Partial<MaterialEntry>) {
    const m = materials.value[index]
    if (m) {
      Object.assign(m, data)
    }
  }

  const totalFilamentWeight = computed(() =>
    materials.value.reduce((sum, m) => sum + m.weight, 0),
  )

  const breakdown = computed(() => calculateCosts({
    materials: materials.value,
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

  watch(printHours, v => { printHours.value = sanitizeInput(v, 0, 9999) })
  watch(printMinutes, v => { printMinutes.value = sanitizeInput(v, 0, 59) })
  watch(kwhPrice, v => { kwhPrice.value = sanitizeInput(v, 0, 10) })
  watch(printerPower, v => { printerPower.value = sanitizeInput(v, 0, 10) })
  watch(depreciation, v => { depreciation.value = sanitizeInput(v, 0, 100) })
  watch(margin, v => { margin.value = sanitizeInput(v, 0, 1000) })
  watch(batchQuantity, v => { batchQuantity.value = sanitizeInput(v, 1, 99999) })

  function setPrinter(id: string) {
    selectedPrinterId.value = id
    const p = printerProfiles.value.find(p => p.id === id)
    if (p) {
      printerPower.value = p.power
      kwhPrice.value = p.kwhPrice
      depreciation.value = p.depreciation
    }
  }

  function resetValues() {
    projectName.value = 'Nuevo Proyecto'
    materials.value = [normalizeMaterial({ filamentId: '', materialId: 'pla', weight: 125, pricePerKg: 20 })]
    printHours.value = 6
    printMinutes.value = 30
    margin.value = 20
    batchQuantity.value = 1
  }

  function saveProject(): string {
    const name = projectName.value.trim() || 'Proyecto sin nombre'
    const projectData: ProjectData = {
      name,
      printerId: selectedPrinterId.value,
      printerPower: printerPower.value,
      kwhPrice: kwhPrice.value,
      depreciation: depreciation.value,
      materials: materials.value.map(m => ({ ...m })),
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
    saveDefaults()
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
    selectedPrinterId.value = proj.printerId ?? 'ender3'
    printerPower.value = proj.printerPower
    kwhPrice.value = proj.kwhPrice
    depreciation.value = proj.depreciation

    if (proj.materials && proj.materials.length > 0) {
      materials.value = proj.materials.map(m => normalizeMaterial(m))
    } else {
      materials.value = [normalizeMaterial({
        materialId: 'pla',
        weight: (proj as any).filamentWeight ?? 125,
        pricePerKg: (proj as any).filamentPrice ?? 20,
      })]
    }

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
      selectedPrinterId.value = saved.printerId ?? 'ender3'
      printerPower.value = saved.printerPower
      kwhPrice.value = saved.kwhPrice
      depreciation.value = saved.depreciation
      if (saved.materials && saved.materials.length > 0) {
        materials.value = saved.materials.map(m => ({ ...m }))
      }
    }
  }

  function saveDefaults() {
    const config: DefaultsConfig = {
      printerId: selectedPrinterId.value,
      printerPower: printerPower.value,
      kwhPrice: kwhPrice.value,
      depreciation: depreciation.value,
      materials: materials.value.map(m => ({ ...m })),
    }
    localStorage.setItem(STORAGE_KEYS.DEFAULTS, JSON.stringify(config))
  }

  return {
    projectName,
    printerPower,
    kwhPrice,
    depreciation,
    printHours,
    printMinutes,
    margin,
    batchQuantity,
    materials,
    selectedPrinterId,
    printerProfiles,
    materialProfiles,
    filaments,
    brands,
    types,
    totalFilamentWeight,
    breakdown,
    totalTimeDisplay,
    setPrinter,
    addMaterial,
    removeMaterial,
    updateMaterial,
    initPrinterProfiles,
    addPrinterProfile,
    updatePrinterProfile,
    removePrinterProfile,
    initMaterialProfiles,
    addMaterialProfile,
    updateMaterialProfile,
    removeMaterialProfile,
    initFilamentData,
    addFilament,
    updateFilament,
    removeFilament,
    addStock,
    deductStock,
    addBrand,
    updateBrand,
    removeBrand,
    addType,
    updateType,
    removeType,
    filamentDisplay,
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
