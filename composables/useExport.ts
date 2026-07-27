import { useCostStore } from '~/stores/costStore'
import { useToast } from '~/composables/useToast'

export function useExport() {
  const store = useCostStore()
  const { showToast } = useToast()

  async function generateAndCopyImage(elementId: string = 'exportCard') {
    const card = document.getElementById(elementId)
    if (!card) {
      showToast('Error: no se encontró la tarjeta')
      return
    }

    let html2canvas: any
    try {
      html2canvas = (await import('html2canvas')).default
    } catch {
      showToast('Error al cargar la librería de imagen')
      return
    }

    const parent = card.parentElement
    const originalStyle = parent?.getAttribute('style')

    if (parent) {
      parent.style.position = 'fixed'
      parent.style.left = '0'
      parent.style.top = '0'
      parent.style.zIndex = '-1'
      parent.style.opacity = '0'
      parent.style.pointerEvents = 'none'
    }

    try {
      const canvas = await html2canvas(card, {
        scale: 2,
        backgroundColor: '#0f172a',
        logging: false,
        useCORS: true,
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
          showToast('Imagen PNG descargada (portapapeles no disponible)')
        }
      }, 'image/png')
    } catch (e) {
      console.error('[useExport]', e)
      showToast('Error al generar la imagen')
    } finally {
      if (parent && originalStyle !== null) {
        parent.setAttribute('style', originalStyle)
      } else if (parent) {
        parent.removeAttribute('style')
      }
    }
  }

  return { generateAndCopyImage }
}
