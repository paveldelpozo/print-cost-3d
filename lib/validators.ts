export function safeNumber(value: unknown, fallback = 0): number {
  const n = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(n) ? n : fallback
}

export function clamp(value: number, min: number, max?: number): number {
  const clamped = Math.max(value, min)
  return max !== undefined ? Math.min(clamped, max) : clamped
}

export function sanitizeInput(value: unknown, min = 0, max?: number, fallback = 0): number {
  return clamp(safeNumber(value, fallback), min, max)
}
