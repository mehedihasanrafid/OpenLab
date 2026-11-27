export type Block = 's' | 'p' | 'd' | 'f'

export type EvidenceStatus = 'measured' | 'evaluated' | 'predicted' | 'unknown'

export type ElementFamilyId =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanoid'
  | 'actinoid'
  | 'unknown'

export interface SourceRecord {
  id: string
  title: string
  authority: string
  url: string
  release: string
  accessedOn: string
  licence: string
  scope: string
  notes: string
}

export interface FamilyDefinition {
  id: ElementFamilyId
  label: string
  shortLabel: string
  description: string
  patternHint: string
}

export interface GridCoordinate {
  /** 1-7 for the main table; 9 for lanthanoids (57-71); 10 for actinoids (89-103) */
  row: number
  /** 1-18 standard periodic table column */
  column: number
}

export type AtomicWeightFootnote = 'g' | 'm' | 'r'

export type AtomicWeightRecord =
  | {
      kind: 'scalar'
      value: number
      uncertainty: number
      footnotes: readonly AtomicWeightFootnote[]
      raw: string
    }
  | {
      kind: 'interval'
      low: number
      high: number
      footnotes: readonly AtomicWeightFootnote[]
      raw: string
    }
  | {
      kind: 'none'
      footnotes: readonly AtomicWeightFootnote[]
      raw: string
    }

export interface AbridgedWeightRecord {
  value: number
  uncertainty: number
  raw: string
}

export type SubshellTuple = readonly [n: number, orbital: 's' | 'p' | 'd' | 'f', electrons: number]

export interface ElectronConfigRecord {
  nistRaw: string
  groundLevel: string
  subshells: readonly SubshellTuple[]
}

export interface IonizationEnergyRecord {
  value: number
  uncertainty?: number
  status: EvidenceStatus
  ref: string
}

export type PhysicalState = 'solid' | 'liquid' | 'gas'

export interface StandardStateRecord {
  value: PhysicalState
  status: EvidenceStatus
}

export type DiscoveryRecord =
  | { kind: 'antiquity'; label: string }
  | { kind: 'year'; year: number; label: string }

export interface ElementPropertiesRecord {
  atomicWeight: AtomicWeightRecord
  abridgedWeight: AbridgedWeightRecord | null
  electronConfig: ElectronConfigRecord | null
  ionizationEnergyEv: IonizationEnergyRecord | null
  electronegativityPauling: number | null
  vanDerWaalsRadiusPm: number | null
  electronAffinityEv: number | null
  oxidationStates: readonly number[] | null
  standardState: StandardStateRecord | null
  meltingPointK: number | null
  boilingPointK: number | null
  densityKgM3: number | null
  discovery: DiscoveryRecord | null
}

export interface ElementIdentity {
  atomicNumber: number
  symbol: string
  name: string
  aliases: readonly string[]
  period: number
  /** 1-18 for main-body elements; null for detached f-block rows (57-71 and 89-103) */
  group: number | null
  block: Block
  familyId: ElementFamilyId
  layout: GridCoordinate
  sourceIds: readonly string[]
  conventionNote?: string
}

export interface ElementRecord extends ElementIdentity {
  properties: ElementPropertiesRecord
}

export type WorkspaceTab =
  | 'explorer'
  | 'compare'
  | 'trends'
  | 'atom'
  | 'formula'
  | 'practice'
  | 'sources'

export type InspectorTab = 'overview' | 'atom' | 'properties' | 'sources'

export type ViewMode = 'table' | 'list'
export type SortField = 'atomicNumber' | 'name' | 'symbol' | 'abridgedWeight' | 'electronegativity' | 'ionizationEnergy'
export type SortDirection = 'asc' | 'desc'

export type TemperatureUnit = 'K' | 'C' | 'F'
export type DensityUnit = 'g/cm3' | 'kg/m3'
export type EnergyUnit = 'eV' | 'kJ/mol'

export interface UnitPreferences {
  temperature: TemperatureUnit
  density: DensityUnit
  energy: EnergyUnit
}

export type NumericPropertyId =
  | 'abridgedWeight'
  | 'electronegativity'
  | 'ionizationEnergy'
  | 'electronAffinity'
  | 'vanDerWaalsRadius'
  | 'meltingPoint'
  | 'boilingPoint'
  | 'density'
  | 'discoveryYear'

export type OverlayMode = 'family' | 'block' | 'state' | NumericPropertyId

export interface SearchMatch {
  element: ElementIdentity
  score: number
  matchedAlias?: string
}

export interface ValidationIssue {
  code: string
  message: string
}

export interface DatasetValidationReport {
  valid: boolean
  elementCount: number
  issues: ValidationIssue[]
}
