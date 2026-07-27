import { useCostStore } from '~/stores/costStore'
import { useToast } from '~/composables/useToast'

export function useExport() {
  const store = useCostStore()
  const { showToast } = useToast()

  async function generateAndCopyImage(elementId: string = 'exportCard') {
    const card = document.getElementById(elementId)
    if (!card) return

    const el = card.querySelector('#exportProjectName')
    const fw = card.querySelector('#exportFilamentWeight')
    const tt = card.querySelector('#exportTotalTime')
    const fc = card.querySelector('#exportFilamentCost')
    const ec = card.querySelector('#exportElectricityCost')
    const dc = card.querySelector('#exportDepreciationCost')
    const tc = card.querySelector('#exportTotalCost')
    const dt = card.querySelector('#exportDate')

    if (el) el.textContent = store.projectName || 'Sin nombre'
    if (fw) fw.textContent = `${store.totalFilamentWeight} gramos`
    if (tt) tt.textContent = store.totalTimeDisplay
    if (fc) fc.textContent = `${store.breakdown.filamentCost.toFixed(2)} €`
    if (ec) ec.textContent = `${store.breakdown.electricityCost.toFixed(2)} €`
    if (dc) dc.textContent = `${store.breakdown.depreciationCost.toFixed(2)} €`
    if (tc) tc.textContent = `${store.breakdown.totalCost.toFixed(2)} €`
    if (dt) dt.textContent = new Date().toLocaleDateString()

    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(card as HTMLElement, {
        scale: 2,
        backgroundColor: '#0f172a',
        logging: false,
      })

      canvas.toBlob(async (blob) => {
        if (!blob) {
          showToast('Error al generar la imagen')
          return
        }
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ])
          showToast('¡Tarjeta PNG copiada al portapapeles!')
        } catch {
          const link = document.createElement('a')
          link.download = `${store.projectName || 'coste_impresion'}_desglose.png`
          link.href = canvas.toDataURL('image/png')
          link.click()
          showToast('Imagen PNG descargada (portapapeles protegido)')
        }
      })
    } catch {
      showToast('Error al generar la imagen')
    }
  }

  return { generateAndCopyImage }
}
