import { useCostStore } from '~/stores/costStore'
import { useToast } from '~/composables/useToast'

export function useExport() {
  const store = useCostStore()
  const { showToast } = useToast()

  function generateAndCopyImage() {
    const b = store.breakdown
    const name = store.projectName || 'Sin nombre'
    const weight = store.totalFilamentWeight
    const time = store.totalTimeDisplay
    const date = new Date().toLocaleDateString()

    const canvas = document.createElement('canvas')
    canvas.width = 1000
    canvas.height = 600
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      showToast('Error al crear la imagen')
      return
    }

    const bg = '#0f172a'
    const cardBg = '#1e293b'
    const border = '#334155'
    const textPrimary = '#f1f5f9'
    const textSecondary = '#94a3b8'
    const textMuted = '#64748b'
    const emerald = '#34d399'
    const emeraldBg = 'rgba(52,211,153,0.1)'
    const emeraldBorder = 'rgba(52,211,153,0.3)'

    function roundRect(x: number, y: number, w: number, h: number, r: number) {
      ctx.beginPath()
      ctx.moveTo(x + r, y)
      ctx.lineTo(x + w - r, y)
      ctx.quadraticCurveTo(x + w, y, x + w, y + r)
      ctx.lineTo(x + w, y + h - r)
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
      ctx.lineTo(x + r, y + h)
      ctx.quadraticCurveTo(x, y + h, x, y + h - r)
      ctx.lineTo(x, y + r)
      ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.closePath()
    }

    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 1000, 600)

    roundRect(24, 24, 952, 552, 24)
    ctx.fillStyle = cardBg
    ctx.fill()
    ctx.strokeStyle = border
    ctx.lineWidth = 1
    ctx.stroke()

    ctx.fillStyle = emerald
    ctx.font = 'bold 18px system-ui, sans-serif'
    ctx.fillText('PrintCost 3D — Resumen', 48, 68)

    ctx.fillStyle = textMuted
    ctx.font = '13px system-ui, sans-serif'
    ctx.fillText(date, 850, 68)

    ctx.strokeStyle = border
    ctx.beginPath()
    ctx.moveTo(48, 88)
    ctx.lineTo(952, 88)
    ctx.stroke()

    roundRect(48, 108, 904, 56, 12)
    ctx.fillStyle = '#0f172a'
    ctx.fill()
    ctx.strokeStyle = border
    ctx.lineWidth = 1
    ctx.stroke()

    ctx.fillStyle = textMuted
    ctx.font = '12px system-ui, sans-serif'
    ctx.fillText('Trabajo de Impresión:', 64, 132)

    ctx.fillStyle = textPrimary
    ctx.font = 'bold 20px system-ui, sans-serif'
    ctx.fillText(name, 64, 156)

    roundRect(48, 180, 440, 64, 12)
    ctx.fillStyle = '#0f172a'
    ctx.fill()
    ctx.strokeStyle = border
    ctx.stroke()

    ctx.fillStyle = textMuted
    ctx.font = '12px system-ui, sans-serif'
    ctx.fillText('Filamento Consumido', 64, 204)
    ctx.fillStyle = textPrimary
    ctx.font = 'bold 15px system-ui, sans-serif'
    ctx.fillText(`${weight} gramos`, 64, 228)

    roundRect(512, 180, 440, 64, 12)
    ctx.fillStyle = '#0f172a'
    ctx.fill()
    ctx.strokeStyle = border
    ctx.stroke()

    ctx.fillStyle = textMuted
    ctx.font = '12px system-ui, sans-serif'
    ctx.fillText('Tiempo Estimado', 528, 204)
    ctx.fillStyle = textPrimary
    ctx.font = 'bold 15px system-ui, sans-serif'
    ctx.fillText(time, 528, 228)

    function drawRow(label: string, value: string, y: number) {
      ctx.strokeStyle = 'rgba(51,65,85,0.4)'
      ctx.beginPath()
      ctx.moveTo(64, y)
      ctx.lineTo(936, y)
      ctx.stroke()

      ctx.fillStyle = textSecondary
      ctx.font = '15px system-ui, sans-serif'
      ctx.fillText(label, 64, y - 8)

      ctx.fillStyle = textPrimary
      ctx.font = 'bold 15px system-ui, sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(value, 936, y - 8)
      ctx.textAlign = 'left'
    }

    drawRow('Coste de Filamento:', `${b.filamentCost.toFixed(2)} €`, 280)
    drawRow('Coste de Electricidad:', `${b.electricityCost.toFixed(2)} €`, 320)
    drawRow('Amortización / Desgaste:', `${b.depreciationCost.toFixed(2)} €`, 360)

    roundRect(300, 388, 400, 80, 16)
    ctx.fillStyle = emeraldBg
    ctx.fill()
    ctx.strokeStyle = emeraldBorder
    ctx.stroke()

    ctx.fillStyle = emerald
    ctx.font = 'bold 11px system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('COSTE TOTAL ESTIMADO', 500, 416)
    ctx.fillStyle = textPrimary
    ctx.font = 'bold 32px system-ui, sans-serif'
    ctx.fillText(`${b.totalCost.toFixed(2)} €`, 500, 454)
    ctx.textAlign = 'left'

    const link = document.createElement('a')
    link.download = `${name}_desglose.png`
    link.href = canvas.toDataURL('image/png')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showToast('Imagen PNG descargada')
  }

  return { generateAndCopyImage }
}
