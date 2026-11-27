import { DEFAULT_UNIT_PREFS } from '../domain/quantities'
import type { DensityUnit, EnergyUnit, TemperatureUnit, UnitPreferences } from '../domain/types'

const STORAGE_KEY = 'openlab.ol01.preferences.v1'

export interface StoredPreferences {
  schemaVersion: 1
  favorites: number[]
  units: UnitPreferences
}

const DEFAULT_PREFERENCES: StoredPreferences = {
  schemaVersion: 1,
  favorites: [],
  units: DEFAULT_UNIT_PREFS,
}

function isValidTemperature(v: unknown): v is TemperatureUnit {
  return v === 'K' || v === 'C' || v === 'F'
}

function isValidDensity(v: unknown): v is DensityUnit {
  return v === 'g/cm3' || v === 'kg/m3'
}

function isValidEnergy(v: unknown): v is EnergyUnit {
  return v === 'eV' || v === 'kJ/mol'
}

export function loadPreferences(): { prefs: StoredPreferences; recovered: boolean } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { prefs: DEFAULT_PREFERENCES, recovered: false }
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') {
      return { prefs: DEFAULT_PREFERENCES, recovered: true }
    }
    const obj = parsed as Record<string, unknown>
    const rawFavs = Array.isArray(obj.favorites) ? obj.favorites : []
    const favorites = Array.from(
      new Set(
        rawFavs.filter(
          (z): z is number => typeof z === 'number' && Number.isInteger(z) && z >= 1 && z <= 118,
        ),
      ),
    ).sort((a, b) => a - b)

    const rawUnits =
      obj.units && typeof obj.units === 'object' ? (obj.units as Record<string, unknown>) : {}
    const units: UnitPreferences = {
      temperature: isValidTemperature(rawUnits.temperature)
        ? rawUnits.temperature
        : DEFAULT_UNIT_PREFS.temperature,
      density: isValidDensity(rawUnits.density) ? rawUnits.density : DEFAULT_UNIT_PREFS.density,
      energy: isValidEnergy(rawUnits.energy) ? rawUnits.energy : DEFAULT_UNIT_PREFS.energy,
    }

    return { prefs: { schemaVersion: 1, favorites, units }, recovered: false }
  } catch {
    return { prefs: DEFAULT_PREFERENCES, recovered: true }
  }
}

export function savePreferences(prefs: StoredPreferences): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
    return true
  } catch {
    return false
  }
}

export function clearPreferences(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore when storage is unavailable
  }
}
