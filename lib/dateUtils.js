// Sri Lanka observes UTC+05:30 throughout the year.
const offset = 330 * 60000
export function day(now) {
  return new Date(now + offset).toISOString().slice(0,10)
}
export function remaining(now) {
  const seconds = Math.ceil((86400000 - (now + offset) % 86400000) / 1000)
  return [Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
    .map(n=>String(n).padStart(2,'0')).join(':')
}
