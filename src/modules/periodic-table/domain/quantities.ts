import type {
  DensityUnit,
  ElementRecord,
  EnergyUnit,
  EvidenceStatus,
  NumericPropertyId,
  TemperatureUnit,
  UnitPreferences,
} from './types'

/** CODATA 2018/2022 exact SI conversion: e * N_A / 1000 = 96.4853321233100184 kJ/(mol·eV) */
export const EV_TO_KJ_MOL = 96.48533212331002

export const DEFAULT_UNIT_PREFS: UnitPreferences = {
  temperature: 'K',
  density: 'g/cm3',
  energy: 'eV',
}

export function convertTemperature(kelvin: number, unit: TemperatureUnit): number {
  if (unit === 'K') return kelvin
  const celsius = kelvin - 273.15
  if (unit === 'C') return celsius
  return (celsius * 9) / 5 + 32
}

export function temperatureUnitLabel(unit: TemperatureUnit): string {
  if (unit === 'K') return 'K'
  if (unit === 'C') return '°C'
  return '°F'
}

export function convertDensity(kgPerM3: number, unit: DensityUnit): number {
  if (unit === 'kg/m3') return kgPerM3
  return kgPerM3 / 1000
}

export function densityUnitLabel(unit: DensityUnit): string {
  return unit === 'g/cm3' ? 'g/cm³' : 'kg/m³'
}

export function convertEnergy(ev: number, unit: EnergyUnit): number {
  if (unit === 'eV') return ev
  return ev * EV_TO_KJ_MOL
}

export function energyUnitLabel(unit: EnergyUnit): string {
  return unit === 'eV' ? 'eV' : 'kJ/mol'
}

export function formatNumber(value: number, maxDecimals = 3): string {
  if (!Number.isFinite(value)) return 'Not available'
  const abs = Math.abs(value)
  if (abs !== 0 && abs < 0.001) {
    return value.toExponential(2)
  }
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: maxDecimals,
  }).format(value)
}

export interface NumericPropertyMeta {
  id: NumericPropertyId
  label: string
  shortLabel: string
  description: string
  sourceId: string
  getUnit: (prefs: UnitPreferences) => string
  getCanonicalValue: (el: ElementRecord) => number | null
  getDisplayValue: (el: ElementRecord, prefs: UnitPreferences) => number | null
  getStatus: (el: ElementRecord) => EvidenceStatus
  formatShort: (value: number, prefs: UnitPreferences) => string
  ratioMeaningful: boolean
  notes?: string
}

export const NUMERIC_PROPERTIES: readonly NumericPropertyMeta[] = [
  {
    id: 'abridgedWeight',
    label: 'Abridged standard atomic weight',
    shortLabel: 'Atomic weight',
    description: 'CIAAW 2024 5-significant-figure abridged standard atomic weight (dimensionless). Elements without a standard atomic weight are omitted.',
    sourceId: 'ciaaw-atomic-weights-2024',
    getUnit: () => 'dimensionless',
    getCanonicalValue: (el) => el.properties.abridgedWeight?.value ?? null,
    getDisplayValue: (el) => el.properties.abridgedWeight?.value ?? null,
    getStatus: (el) => (el.properties.abridgedWeight ? 'evaluated' : 'unknown'),
    formatShort: (v) => formatNumber(v, 3),
    ratioMeaningful: true,
  },
  {
    id: 'electronegativity',
    label: 'Electronegativity (Pauling)',
    shortLabel: 'Electronegativity',
    description: 'Relative tendency of an atom to attract bonding electrons on the Pauling scale.',
    sourceId: 'pubchem-ptable',
    getUnit: () => 'Pauling',
    getCanonicalValue: (el) => el.properties.electronegativityPauling,
    getDisplayValue: (el) => el.properties.electronegativityPauling,
    getStatus: (el) => (el.properties.electronegativityPauling !== null ? 'evaluated' : 'unknown'),
    formatShort: (v) => formatNumber(v, 2),
    ratioMeaningful: true,
  },
  {
    id: 'ionizationEnergy',
    label: 'First ionization energy',
    shortLabel: '1st Ionization',
    description: 'Minimum energy required to remove the outermost electron from a neutral ground-state atom (NIST ASD).',
    sourceId: 'nist-asd',
    getUnit: (prefs) => energyUnitLabel(prefs.energy),
    getCanonicalValue: (el) => el.properties.ionizationEnergyEv?.value ?? null,
    getDisplayValue: (el, prefs) => {
      const v = el.properties.ionizationEnergyEv?.value ?? null
      return v === null ? null : convertEnergy(v, prefs.energy)
    },
    getStatus: (el) => el.properties.ionizationEnergyEv?.status ?? 'unknown',
    formatShort: (v, prefs) => formatNumber(v, prefs.energy === 'eV' ? 2 : 0),
    ratioMeaningful: true,
  },
  {
    id: 'electronAffinity',
    label: 'Electron affinity',
    shortLabel: 'Electron affinity',
    description: 'Energy released when an electron is added to a neutral gaseous atom (positive = exothermic, PubChem convention).',
    sourceId: 'pubchem-ptable',
    getUnit: (prefs) => energyUnitLabel(prefs.energy),
    getCanonicalValue: (el) => el.properties.electronAffinityEv,
    getDisplayValue: (el, prefs) => {
      const v = el.properties.electronAffinityEv
      return v === null ? null : convertEnergy(v, prefs.energy)
    },
    getStatus: (el) => (el.properties.electronAffinityEv !== null ? 'evaluated' : 'unknown'),
    formatShort: (v, prefs) => formatNumber(v, prefs.energy === 'eV' ? 2 : 0),
    ratioMeaningful: false,
    notes: 'Sign convention: positive value denotes energy released upon electron attachment.',
  },
  {
    id: 'vanDerWaalsRadius',
    label: 'Van der Waals radius',
    shortLabel: 'vdW radius',
    description: 'Effective non-bonded atomic radius in picometres (PubChem AtomicRadius compilation).',
    sourceId: 'pubchem-ptable',
    getUnit: () => 'pm',
    getCanonicalValue: (el) => el.properties.vanDerWaalsRadiusPm,
    getDisplayValue: (el) => el.properties.vanDerWaalsRadiusPm,
    getStatus: (el) => (el.properties.vanDerWaalsRadiusPm !== null ? 'evaluated' : 'unknown'),
    formatShort: (v) => formatNumber(v, 0),
    ratioMeaningful: true,
  },
  {
    id: 'meltingPoint',
    label: 'Melting point',
    shortLabel: 'Melting pt',
    description: 'Solid-to-liquid transition temperature (or documented sublimation/pressure-dependent transition for C and He).',
    sourceId: 'pubchem-ptable',
    getUnit: (prefs) => temperatureUnitLabel(prefs.temperature),
    getCanonicalValue: (el) => el.properties.meltingPointK,
    getDisplayValue: (el, prefs) => {
      const v = el.properties.meltingPointK
      return v === null ? null : convertTemperature(v, prefs.temperature)
    },
    getStatus: (el) => (el.properties.meltingPointK !== null ? 'evaluated' : 'unknown'),
    formatShort: (v) => formatNumber(v, 1),
    ratioMeaningful: false,
    notes: 'Stored canonically in Kelvin. Helium requires elevated pressure (~2.5 MPa) to solidify; carbon sublimes at atmospheric pressure.',
  },
  {
    id: 'boilingPoint',
    label: 'Boiling point',
    shortLabel: 'Boiling pt',
    description: 'Liquid-to-gas transition temperature at standard pressure where available.',
    sourceId: 'pubchem-ptable',
    getUnit: (prefs) => temperatureUnitLabel(prefs.temperature),
    getCanonicalValue: (el) => el.properties.boilingPointK,
    getDisplayValue: (el, prefs) => {
      const v = el.properties.boilingPointK
      return v === null ? null : convertTemperature(v, prefs.temperature)
    },
    getStatus: (el) => (el.properties.boilingPointK !== null ? 'evaluated' : 'unknown'),
    formatShort: (v) => formatNumber(v, 1),
    ratioMeaningful: false,
  },
  {
    id: 'density',
    label: 'Density',
    shortLabel: 'Density',
    description: 'Mass per unit volume near standard conditions (gas densities at STP; solid/liquid near 298 K).',
    sourceId: 'pubchem-ptable',
    getUnit: (prefs) => densityUnitLabel(prefs.density),
    getCanonicalValue: (el) => el.properties.densityKgM3,
    getDisplayValue: (el, prefs) => {
      const v = el.properties.densityKgM3
      return v === null ? null : convertDensity(v, prefs.density)
    },
    getStatus: (el) => (el.properties.densityKgM3 !== null ? 'evaluated' : 'unknown'),
    formatShort: (v, prefs) => formatNumber(v, prefs.density === 'g/cm3' ? 2 : 1),
    ratioMeaningful: true,
  },
  {
    id: 'discoveryYear',
    label: 'Discovery year',
    shortLabel: 'Discovered',
    description: 'Recorded year of discovery or synthesis (elements known since antiquity are excluded from the numeric scale).',
    sourceId: 'pubchem-ptable',
    getUnit: () => 'year',
    getCanonicalValue: (el) =>
      el.properties.discovery?.kind === 'year' ? el.properties.discovery.year : null,
    getDisplayValue: (el) =>
      el.properties.discovery?.kind === 'year' ? el.properties.discovery.year : null,
    getStatus: (el) =>
      el.properties.discovery?.kind === 'year' ? 'evaluated' : 'unknown',
    formatShort: (v) => String(Math.round(v)),
    ratioMeaningful: false,
  },
] as const

export const NUMERIC_PROPERTY_MAP: ReadonlyMap<NumericPropertyId, NumericPropertyMeta> = new Map(
  NUMERIC_PROPERTIES.map((prop) => [prop.id, prop]),
)

export interface ScaleDomain {
  min: number
  max: number
  availableCount: number
  missingCount: number
  excludedNonPositive: number
  isConstant: boolean
  useLog: boolean
}

export function computeScaleDomain(
  elements: readonly ElementRecord[],
  property: NumericPropertyMeta,
  prefs: UnitPreferences,
  useLog = false,
): ScaleDomain {
  let min = Infinity
  let max = -Infinity
  let availableCount = 0
  let missingCount = 0
  let excludedNonPositive = 0

  for (const el of elements) {
    const val = property.getDisplayValue(el, prefs)
    if (val === null || !Number.isFinite(val)) {
      missingCount += 1
      continue
    }
    if (useLog && val <= 0) {
      excludedNonPositive += 1
      continue
    }
    availableCount += 1
    if (val < min) min = val
    if (val > max) max = val
  }

  if (availableCount === 0) {
    return {
      min: 0,
      max: 0,
      availableCount: 0,
      missingCount,
      excludedNonPositive,
      isConstant: true,
      useLog,
    }
  }

  return {
    min,
    max,
    availableCount,
    missingCount,
    excludedNonPositive,
    isConstant: min === max,
    useLog,
  }
}

export function normalizeToUnitInterval(value: number, domain: ScaleDomain): number | null {
  if (!Number.isFinite(value) || domain.availableCount === 0) return null
  if (domain.useLog && value <= 0) return null
  if (domain.isConstant) return 0.5

  const raw = domain.useLog
    ? (Math.log10(value) - Math.log10(domain.min)) / (Math.log10(domain.max) - Math.log10(domain.min))
    : (value - domain.min) / (domain.max - domain.min)

  if (!Number.isFinite(raw)) return 0.5
  return Math.max(0, Math.min(1, raw))
}

/**
 * Perceptually ordered sequential color ramp (deep slate-blue -> teal -> amber -> coral)
 * suitable for dark & light surfaces with translucent tile fills and crisp borders.
 */
export function sequentialRampColor(t: number): { bg: string; border: string } {
  const clamped = Math.max(0, Math.min(1, t))
  // Interpolate HSL hue 220 (blue) -> 170 (teal) -> 45 (amber) -> 12 (coral)
  let h: number
  let s: number
  let l: number
  if (clamped < 0.5) {
    const u = clamped * 2
    h = 220 - u * 58
    s = 70 + u * 6
    l = 52 - u * 4
  } else {
    const u = (clamped - 0.5) * 2
    h = 162 - u * 148
    s = 76 + u * 8
    l = 48 + u * 8
  }
  return {
    bg: `hsla(${h.toFixed(0)}, ${s.toFixed(0)}%, ${l.toFixed(0)}%, 0.24)`,
    border: `hsl(${h.toFixed(0)}, ${Math.min(92, s + 6).toFixed(0)}%, ${Math.max(40, l).toFixed(0)}%)`,
  }
}

/** Escape a CSV cell value and mitigate spreadsheet formula injection (=, +, -, @, tab, CR). */
export function escapeCsvCell(raw: string | number | null | undefined): string {
  if (raw === null || raw === undefined) return ''
  let str = String(raw)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

export function buildElementsCsv(
  elements: readonly ElementRecord[],
  prefs: UnitPreferences,
): string {
  const headers = [
    'AtomicNumber',
    'Symbol',
    'Name',
    'Family',
    'Period',
    'Group',
    'Block',
    'StandardAtomicWeight_CIAAW2024',
    'AbridgedAtomicWeight_CIAAW2024',
    'GroundStateConfig_NIST',
    `FirstIonizationEnergy_${energyUnitLabel(prefs.energy)}_NIST`,
    'Electronegativity_Pauling_PubChem',
    'VanDerWaalsRadius_pm_PubChem',
    `MeltingPoint_${temperatureUnitLabel(prefs.temperature)}_PubChem`,
    `BoilingPoint_${temperatureUnitLabel(prefs.temperature)}_PubChem`,
    `Density_${densityUnitLabel(prefs.density)}_PubChem`,
    'StandardState_PubChem',
    'Discovery_PubChem',
  ]

  const rows = elements.map((el) => {
    const p = el.properties
    const ie = p.ionizationEnergyEv ? convertEnergy(p.ionizationEnergyEv.value, prefs.energy) : ''
    const mp = p.meltingPointK !== null ? convertTemperature(p.meltingPointK, prefs.temperature) : ''
    const bp = p.boilingPointK !== null ? convertTemperature(p.boilingPointK, prefs.temperature) : ''
    const dens = p.densityKgM3 !== null ? convertDensity(p.densityKgM3, prefs.density) : ''
    return [
      el.atomicNumber,
      el.symbol,
      el.name,
      el.familyId,
      el.period,
      el.group ?? 'f-block',
      el.block,
      p.atomicWeight.raw,
      p.abridgedWeight?.raw ?? '',
      p.electronConfig?.nistRaw ?? '',
      ie,
      p.electronegativityPauling ?? '',
      p.vanDerWaalsRadiusPm ?? '',
      mp,
      bp,
      dens,
      p.standardState ? `${p.standardState.value} (${p.standardState.status})` : '',
      p.discovery?.label ?? '',
    ]
      .map(escapeCsvCell)
      .join(',')
  })

  return [headers.map(escapeCsvCell).join(','), ...rows].join('\n')
}
