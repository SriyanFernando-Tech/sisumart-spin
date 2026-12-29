export const RELOAD_20 = 'RELOAD_20'
export const DATA_1_5GB = 'DATA_1_5GB'
export const PASS = 'PASS'
export const INACTIVE_50 = 'RELOAD_50_UPCOMING'
export const INACTIVE_100 = 'RELOAD_100_UPCOMING'

export function getSpinResult(spinCount) {
  if (spinCount % 10 === 0) return RELOAD_20
  if (spinCount % 11 === 0) return DATA_1_5GB
  return PASS
}

export const segments = [
  DATA_1_5GB, PASS, INACTIVE_50, PASS, RELOAD_20,
  PASS, INACTIVE_100, PASS, PASS, PASS
]

export function destination(current, result, number) {
  const choices = segments.flatMap((key, i) => key === result ? [i] : [])
  if (!choices.length) throw new Error('No active wheel segment for result')
  const index = choices[(number * 5) % choices.length]
  const angle = -index * (360 / segments.length)
  return current + 6 * 360 + ((angle - current % 360 + 720) % 360)
}

