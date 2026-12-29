import {DATA_1_5GB, RELOAD_20, PASS, INACTIVE_50, INACTIVE_100} from './spinLogic.js'

export const rewards = {
  [DATA_1_5GB]: '1.5GB Data',
  [RELOAD_20]: 'Rs.20 Reload',
  [PASS]: 'PASS',
  [INACTIVE_50]: 'Rs.50 Reload · Upcoming',
  [INACTIVE_100]: 'Rs.100 Reload · Upcoming'
}
export const networks = ['Dialog', 'Mobitel', 'Hutch', 'Airtel (where supported)']
export const reloadEvery = null
export function hasReload() { return false }

