<script setup lang="ts">
const store = useCostStore()

const chartData = computed(() => {
  const b = store.breakdown
  const total = b.filamentCost + b.electricityCost + b.depreciationCost
  if (total === 0) return []

  const segments = [
    { label: 'Filamento', value: b.filamentCost, color: '#34d399' },
    { label: 'Electricidad', value: b.electricityCost, color: '#fbbf24' },
    { label: 'Amortización', value: b.depreciationCost, color: '#60a5fa' },
  ]

  let currentAngle = -90
  return segments.map((seg) => {
    const angle = (seg.value / total) * 360
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    currentAngle = endAngle
    return { ...seg, startAngle, endAngle, pct: ((seg.value / total) * 100).toFixed(1) }
  })
})

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(seg: { startAngle: number; endAngle: number }) {
  const cx = 60, cy = 60, r = 55
  const start = polarToCartesian(cx, cy, r, seg.startAngle)
  const end = polarToCartesian(cx, cy, r, seg.endAngle)
  const large = seg.endAngle - seg.startAngle > 180 ? 1 : 0
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 1 ${end.x} ${end.y} L ${cx} ${cy} Z`
}

function dashArray(seg: { startAngle: number; endAngle: number }) {
  const circumference = 2 * Math.PI * 48
  const totalAngle = seg.endAngle - seg.startAngle
  const length = (totalAngle / 360) * circumference
  const offset = (seg.startAngle + 90) / 360 * circumference
  return { dash: `${length} ${circumference - length}`, offset: -offset }
}
</script>

<template>
  <div v-if="chartData.length > 0" class="flex items-center gap-4 py-3">
    <svg width="120" height="120" viewBox="0 0 120 120" class="shrink-0">
      <circle cx="60" cy="60" r="48" fill="none" stroke="var(--border-subtle)" stroke-width="14" />
      <g v-for="(seg, i) in chartData" :key="i">
        <circle
          cx="60" cy="60" r="48"
          fill="none"
          :stroke="seg.color"
          stroke-width="14"
          stroke-linecap="butt"
          :stroke-dasharray="dashArray(seg).dash"
          :stroke-dashoffset="dashArray(seg).offset"
          transform="rotate(-90 60 60)"
          class="transition-all duration-300"
        />
      </g>
      <text x="60" y="56" text-anchor="middle" class="text-[var(--text-primary)] text-[10px] font-bold fill-current">
        {{ store.breakdown.totalCost.toFixed(1) }}
      </text>
      <text x="60" y="68" text-anchor="middle" class="text-[var(--text-muted)] text-[7px] fill-current">€</text>
    </svg>

    <div class="flex-1 space-y-1.5">
      <div v-for="seg in chartData" :key="seg.label" class="flex items-center gap-2 text-xs">
        <span class="w-2.5 h-2.5 rounded-full shrink-0" :style="{ backgroundColor: seg.color }" />
        <span class="text-[var(--text-muted)] flex-1">{{ seg.label }}</span>
        <span class="text-[var(--text-secondary)] font-medium">{{ seg.pct }}%</span>
      </div>
    </div>
  </div>
</template>
