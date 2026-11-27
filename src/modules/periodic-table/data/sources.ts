import type { ElementFamilyId, FamilyDefinition, SourceRecord } from '../domain/types'

export const DATASET_META = {
  moduleId: 'OL-01',
  slug: 'periodic-table',
  datasetVersion: '1.0.0',
  updatedOn: '2026-11-27',
  includedDatasets: [
    'All 118 IUPAC official element identities, symbols, names, periods, groups & blocks',
    'CIAAW 2024 Standard Atomic Weights (intervals, uncertainties & g/m/r footnotes) and Abridged Weights',
    'NIST ASD Ground-State Electron Configurations & First Ionization Energies (Z = 1–108, with uncertainties & status)',
    'PubChem Periodic Table physical & chemical properties (Pauling electronegativity, van der Waals radius, electron affinity, melting/boiling points, density, oxidation states, standard state & discovery year)',
  ],
  notYetLoaded: [
    {
      name: 'Full isotopic / nuclide stability & half-life dataset',
      plannedSource: 'IAEA Nuclear Data Services / CIAAW isotopic compositions (deferred to dedicated partition)',
    },
    {
      name: 'Atomic emission/absorption reference line spectra',
      plannedSource: 'NIST Atomic Spectra Database line lists',
    },
    {
      name: '3D WebGL hydrogenic orbital isosurface sampler',
      plannedSource: 'Validated quantum-mechanical wavefunction solver + Web Worker',
    },
  ],
} as const

export const SOURCES: readonly SourceRecord[] = [
  {
    id: 'iupac-periodic-table',
    title: 'IUPAC Periodic Table of the Elements',
    authority: 'International Union of Pure and Applied Chemistry (IUPAC)',
    url: 'https://iupac.org/what-we-do/periodic-table-of-elements/',
    release: 'May 4, 2022 release (118 officially named elements, Z = 1–118)',
    accessedOn: '2026-11-27',
    licence: 'Public scientific reference (attributed)',
    scope: 'Atomic numbers 1–118, official symbols, official English element names (Aluminium, Caesium, Sulfur), periods 1–7, groups 1–18, and detached 15-element lanthanoid/actinoid series.',
    notes: 'Primary authority for element identities and official names of elements 113 (Nh), 115 (Mc), 117 (Ts), and 118 (Og).',
  },
  {
    id: 'ciaaw-atomic-weights-2024',
    title: 'CIAAW Standard Atomic Weights & Abridged Standard Atomic Weights (2024)',
    authority: 'IUPAC Commission on Isotopic Abundances and Atomic Weights (CIAAW)',
    url: 'https://www.ciaaw.org/atomic-weights.htm',
    release: '2021 evaluation + 2024 revisions (Gd, Lu, Zr)',
    accessedOn: '2026-11-27',
    licence: 'Public scientific evaluation (attributed)',
    scope: 'Standard atomic weight intervals (14 elements), scalar weights with uncertainties (70 elements), footnotes (g, m, r), elements without standard atomic weight (34 elements), and 5-significant-figure abridged standard atomic weights.',
    notes: 'Interval bounds are preserved verbatim; elements without standard atomic weights are never replaced with invented numbers in molar-mass calculations.',
  },
  {
    id: 'nist-asd',
    title: 'NIST Atomic Spectra Database (ASD) — Ground States and Ionization Energies',
    authority: 'National Institute of Standards and Technology (NIST, U.S. Dept. of Commerce)',
    url: 'https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html',
    release: 'NIST ASD v5 (queried H–Og I)',
    accessedOn: '2026-11-27',
    licence: 'U.S. Government Public Domain (17 U.S.C. § 105, attributed)',
    scope: 'Ground-state electron configurations (subshell occupancies, ground term levels) and first ionization energies in eV with uncertainties and experimental/interpolated/theoretical status for Z = 1–108.',
    notes: 'Shell schematics and noble-gas shorthands are derived strictly from NIST ASD subshell occupancies (preserving Cr, Cu, Pd, Pt, Au, Lr exceptions). Z = 109–118 are marked unavailable where NIST ASD has no evaluated neutral ground-state record.',
  },
  {
    id: 'pubchem-ptable',
    title: 'PubChem Periodic Table of Elements (PUG-REST JSON)',
    authority: 'National Center for Biotechnology Information (NCBI / NLM / NIH)',
    url: 'https://pubchem.ncbi.nlm.nih.gov/ptable/',
    release: 'Live PUG-REST periodic table compilation',
    accessedOn: '2026-11-27',
    licence: 'U.S. National Library of Medicine Public Data (attributed)',
    scope: 'Pauling electronegativity, van der Waals radius (pm), electron affinity (eV, positive = energy released), oxidation states, standard state (298.15 K, including predicted markers for superheavy elements), melting/boiling points (K), density (stored as kg/m³), and discovery year.',
    notes: 'Empty source fields are stored as null (never zero). Note: Helium melting point (0.95 K) requires elevated pressure (~2.5 MPa); carbon melting point corresponds to sublimation/triple-point conditions.',
  },
  {
    id: 'iupac-red-book-2005',
    title: 'Nomenclature of Inorganic Chemistry (IUPAC Recommendations 2005 / Red Book)',
    authority: 'International Union of Pure and Applied Chemistry (IUPAC)',
    url: 'https://iupac.org/what-we-do/books/redbook/',
    release: '2005 Recommendations',
    accessedOn: '2026-11-27',
    licence: 'Public scientific recommendations (attributed)',
    scope: 'Group numbering 1–18, preferred series terminology ("lanthanoids" and "actinoids"), and regional spelling variants.',
    notes: 'Documents IUPAC preference for lanthanoid/actinoid naming and group 1–18 numbering.',
  },
  {
    id: 'openlab-ol01-classification',
    title: 'OpenLab OL-01 Classification & Layout Convention',
    authority: 'OpenLab OL-01 Specification',
    url: 'https://iupac.org/what-we-do/periodic-table-of-elements/',
    release: 'v1.0 (2026-11-27)',
    accessedOn: '2026-11-27',
    licence: 'OpenLab project documentation',
    scope: 'Chemical family groupings, metalloid boundary (B, Si, Ge, As, Sb, Te), detached f-block Group 3 placeholders, Helium s-block note, and superheavy unverified classification (Z = 109–118).',
    notes: 'Chemical family boundaries are documented educational conventions rather than universally unique assignments.',
  },
] as const

export const SOURCE_MAP: ReadonlyMap<string, SourceRecord> = new Map(
  SOURCES.map((source) => [source.id, source]),
)

export const FAMILIES: readonly FamilyDefinition[] = [
  {
    id: 'alkali-metal',
    label: 'Alkali metal',
    shortLabel: 'Alkali',
    description: 'Group 1 metallic elements (Li–Fr), excluding hydrogen.',
    patternHint: 'G1',
  },
  {
    id: 'alkaline-earth',
    label: 'Alkaline earth metal',
    shortLabel: 'Alkaline earth',
    description: 'Group 2 metallic elements (Be–Ra).',
    patternHint: 'G2',
  },
  {
    id: 'transition-metal',
    label: 'Transition metal',
    shortLabel: 'Transition',
    description: 'd-block metals in Groups 3–12 through Hassium (Z = 108).',
    patternHint: 'd-blk',
  },
  {
    id: 'post-transition',
    label: 'Post-transition metal',
    shortLabel: 'Post-transition',
    description: 'p-block metals located between transition metals and metalloids (Al, Ga, In, Sn, Tl, Pb, Bi, Po).',
    patternHint: 'p-met',
  },
  {
    id: 'metalloid',
    label: 'Metalloid',
    shortLabel: 'Metalloid',
    description: 'Elements along the conventional metal/nonmetal boundary (B, Si, Ge, As, Sb, Te).',
    patternHint: 'Semi',
  },
  {
    id: 'reactive-nonmetal',
    label: 'Reactive nonmetal',
    shortLabel: 'Nonmetal',
    description: 'Nonmetallic elements outside the halogen and noble gas groups (H, C, N, O, P, S, Se).',
    patternHint: 'Nonm',
  },
  {
    id: 'halogen',
    label: 'Halogen',
    shortLabel: 'Halogen',
    description: 'Group 17 elements through Astatine (F, Cl, Br, I, At).',
    patternHint: 'G17',
  },
  {
    id: 'noble-gas',
    label: 'Noble gas',
    shortLabel: 'Noble gas',
    description: 'Group 18 elements through Radon (He, Ne, Ar, Kr, Xe, Rn).',
    patternHint: 'G18',
  },
  {
    id: 'lanthanoid',
    label: 'Lanthanoid',
    shortLabel: 'Lanthanoid',
    description: 'Period 6 f-block series, elements 57–71 (La–Lu). Displayed in the detached upper f-block row.',
    patternHint: '57–71',
  },
  {
    id: 'actinoid',
    label: 'Actinoid',
    shortLabel: 'Actinoid',
    description: 'Period 7 f-block series, elements 89–103 (Ac–Lr). Displayed in the detached lower f-block row.',
    patternHint: '89–103',
  },
  {
    id: 'unknown',
    label: 'Unverified chemical family',
    shortLabel: 'Unverified',
    description: 'Superheavy elements Z = 109–118 (Mt–Og) whose bulk chemical family classification is not yet experimentally established.',
    patternHint: 'SH',
  },
] as const

export const FAMILY_MAP: ReadonlyMap<ElementFamilyId, FamilyDefinition> = new Map(
  FAMILIES.map((family) => [family.id, family]),
)
