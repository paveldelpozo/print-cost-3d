export interface PrinterProfile {
  id: string
  name: string
  power: number
  kwhPrice: number
  description: string
}

export const PRINTERS: PrinterProfile[] = [
  { id: 'ender3', name: 'Ender 3 / CR-10', power: 0.2, kwhPrice: 0.2154, description: 'Estándar, 200W aprox' },
  { id: 'ender3pro', name: 'Ender 3 Pro/V2', power: 0.25, kwhPrice: 0.2154, description: '250W aprox' },
  { id: 'prusa_mk3', name: 'Prusa i3 MK3/S/+', power: 0.12, kwhPrice: 0.2154, description: 'Eficiente, 120W' },
  { id: 'prusa_mk4', name: 'Prusa MK4', power: 0.15, kwhPrice: 0.2154, description: '150W aprox' },
  { id: 'bambu_p1', name: 'Bambu Lab P1S', power: 0.35, kwhPrice: 0.2154, description: '350W en impresión' },
  { id: 'bambu_x1', name: 'Bambu Lab X1C', power: 0.4, kwhPrice: 0.2154, description: '400W, cama caliente' },
  { id: 'voron_24', name: 'Voron 2.4', power: 0.3, kwhPrice: 0.2154, description: '300W aprox' },
  { id: 'custom_printer', name: 'Personalizada', power: 0.2, kwhPrice: 0.2154, description: 'Introduce tus propios valores' },
]

export function getPrinter(id: string): PrinterProfile | undefined {
  return PRINTERS.find(p => p.id === id)
}
