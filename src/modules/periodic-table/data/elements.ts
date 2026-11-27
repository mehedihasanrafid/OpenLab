import type { Block, ElementFamilyId, ElementIdentity, ElementRecord } from '../domain/types'
import { ELEMENT_PROPERTIES } from './elementProperties'

type RawElementTuple = readonly [
  atomicNumber: number,
  symbol: string,
  name: string,
  period: number,
  group: number | null,
  block: Block,
  familyId: ElementFamilyId,
  row: number,
  column: number,
  aliases?: readonly string[],
  conventionNote?: string,
]

const CORE_SOURCES = ['iupac-periodic-table', 'openlab-ol01-classification'] as const
const SERIES_SOURCES = ['iupac-periodic-table', 'iupac-red-book-2005', 'openlab-ol01-classification'] as const

const HELIUM_NOTE =
  'Displayed in Group 18 with the noble gases by chemical convention; its ground-state valence electrons belong to the s block.'
const LANTHANOID_NOTE =
  'Placed in the detached 15-element lanthanoid row (57–71) under the IUPAC 18-column convention; Group 3 membership (La vs Lu) remains a documented convention choice.'
const ACTINOID_NOTE =
  'Placed in the detached 15-element actinoid row (89–103) under the IUPAC 18-column convention; Group 3 membership (Ac vs Lr) remains a documented convention choice.'
const SUPERHEAVY_NOTE =
  'Superheavy element synthesized in minute quantities; macroscopic phase and chemical family are not inferred from periodic position alone.'
const METALLOID_NOTE =
  'Assigned as a metalloid under the documented 6-element boundary convention (B, Si, Ge, As, Sb, Te); boundary definitions vary slightly across references.'
const ASTATINE_NOTE =
  'Grouped with the Group 17 halogens here; some references classify astatine as a metalloid or post-transition metal.'
const POLONIUM_NOTE =
  'Grouped with post-transition metals here; some references classify polonium as a metalloid.'

/**
 * All 118 officially named elements from the IUPAC Periodic Table of the Elements.
 * Only verified identity, periodic position, block, layout coordinates, and documented
 * classification conventions are stored in this initial dataset.
 */
const RAW_ELEMENTS: readonly RawElementTuple[] = [
  // Period 1
  [1, 'H', 'Hydrogen', 1, 1, 's', 'reactive-nonmetal', 1, 1],
  [2, 'He', 'Helium', 1, 18, 's', 'noble-gas', 1, 18, undefined, HELIUM_NOTE],

  // Period 2
  [3, 'Li', 'Lithium', 2, 1, 's', 'alkali-metal', 2, 1],
  [4, 'Be', 'Beryllium', 2, 2, 's', 'alkaline-earth', 2, 2],
  [5, 'B', 'Boron', 2, 13, 'p', 'metalloid', 2, 13, undefined, METALLOID_NOTE],
  [6, 'C', 'Carbon', 2, 14, 'p', 'reactive-nonmetal', 2, 14],
  [7, 'N', 'Nitrogen', 2, 15, 'p', 'reactive-nonmetal', 2, 15],
  [8, 'O', 'Oxygen', 2, 16, 'p', 'reactive-nonmetal', 2, 16],
  [9, 'F', 'Fluorine', 2, 17, 'p', 'halogen', 2, 17],
  [10, 'Ne', 'Neon', 2, 18, 'p', 'noble-gas', 2, 18],

  // Period 3
  [11, 'Na', 'Sodium', 3, 1, 's', 'alkali-metal', 3, 1],
  [12, 'Mg', 'Magnesium', 3, 2, 's', 'alkaline-earth', 3, 2],
  [13, 'Al', 'Aluminium', 3, 13, 'p', 'post-transition', 3, 13, ['Aluminum']],
  [14, 'Si', 'Silicon', 3, 14, 'p', 'metalloid', 3, 14, undefined, METALLOID_NOTE],
  [15, 'P', 'Phosphorus', 3, 15, 'p', 'reactive-nonmetal', 3, 15],
  [16, 'S', 'Sulfur', 3, 16, 'p', 'reactive-nonmetal', 3, 16, ['Sulphur']],
  [17, 'Cl', 'Chlorine', 3, 17, 'p', 'halogen', 3, 17],
  [18, 'Ar', 'Argon', 3, 18, 'p', 'noble-gas', 3, 18],

  // Period 4
  [19, 'K', 'Potassium', 4, 1, 's', 'alkali-metal', 4, 1],
  [20, 'Ca', 'Calcium', 4, 2, 's', 'alkaline-earth', 4, 2],
  [21, 'Sc', 'Scandium', 4, 3, 'd', 'transition-metal', 4, 3],
  [22, 'Ti', 'Titanium', 4, 4, 'd', 'transition-metal', 4, 4],
  [23, 'V', 'Vanadium', 4, 5, 'd', 'transition-metal', 4, 5],
  [24, 'Cr', 'Chromium', 4, 6, 'd', 'transition-metal', 4, 6],
  [25, 'Mn', 'Manganese', 4, 7, 'd', 'transition-metal', 4, 7],
  [26, 'Fe', 'Iron', 4, 8, 'd', 'transition-metal', 4, 8],
  [27, 'Co', 'Cobalt', 4, 9, 'd', 'transition-metal', 4, 9],
  [28, 'Ni', 'Nickel', 4, 10, 'd', 'transition-metal', 4, 10],
  [29, 'Cu', 'Copper', 4, 11, 'd', 'transition-metal', 4, 11],
  [30, 'Zn', 'Zinc', 4, 12, 'd', 'transition-metal', 4, 12],
  [31, 'Ga', 'Gallium', 4, 13, 'p', 'post-transition', 4, 13],
  [32, 'Ge', 'Germanium', 4, 14, 'p', 'metalloid', 4, 14, undefined, METALLOID_NOTE],
  [33, 'As', 'Arsenic', 4, 15, 'p', 'metalloid', 4, 15, undefined, METALLOID_NOTE],
  [34, 'Se', 'Selenium', 4, 16, 'p', 'reactive-nonmetal', 4, 16],
  [35, 'Br', 'Bromine', 4, 17, 'p', 'halogen', 4, 17],
  [36, 'Kr', 'Krypton', 4, 18, 'p', 'noble-gas', 4, 18],

  // Period 5
  [37, 'Rb', 'Rubidium', 5, 1, 's', 'alkali-metal', 5, 1],
  [38, 'Sr', 'Strontium', 5, 2, 's', 'alkaline-earth', 5, 2],
  [39, 'Y', 'Yttrium', 5, 3, 'd', 'transition-metal', 5, 3],
  [40, 'Zr', 'Zirconium', 5, 4, 'd', 'transition-metal', 5, 4],
  [41, 'Nb', 'Niobium', 5, 5, 'd', 'transition-metal', 5, 5],
  [42, 'Mo', 'Molybdenum', 5, 6, 'd', 'transition-metal', 5, 6],
  [43, 'Tc', 'Technetium', 5, 7, 'd', 'transition-metal', 5, 7],
  [44, 'Ru', 'Ruthenium', 5, 8, 'd', 'transition-metal', 5, 8],
  [45, 'Rh', 'Rhodium', 5, 9, 'd', 'transition-metal', 5, 9],
  [46, 'Pd', 'Palladium', 5, 10, 'd', 'transition-metal', 5, 10],
  [47, 'Ag', 'Silver', 5, 11, 'd', 'transition-metal', 5, 11],
  [48, 'Cd', 'Cadmium', 5, 12, 'd', 'transition-metal', 5, 12],
  [49, 'In', 'Indium', 5, 13, 'p', 'post-transition', 5, 13],
  [50, 'Sn', 'Tin', 5, 14, 'p', 'post-transition', 5, 14],
  [51, 'Sb', 'Antimony', 5, 15, 'p', 'metalloid', 5, 15, undefined, METALLOID_NOTE],
  [52, 'Te', 'Tellurium', 5, 16, 'p', 'metalloid', 5, 16, undefined, METALLOID_NOTE],
  [53, 'I', 'Iodine', 5, 17, 'p', 'halogen', 5, 17],
  [54, 'Xe', 'Xenon', 5, 18, 'p', 'noble-gas', 5, 18],

  // Period 6 (main body cols 1-2, detached 57-71 in row 9 cols 4-18, main body cols 4-18)
  [55, 'Cs', 'Caesium', 6, 1, 's', 'alkali-metal', 6, 1, ['Cesium']],
  [56, 'Ba', 'Barium', 6, 2, 's', 'alkaline-earth', 6, 2],
  [57, 'La', 'Lanthanum', 6, null, 'f', 'lanthanoid', 9, 4, undefined, LANTHANOID_NOTE],
  [58, 'Ce', 'Cerium', 6, null, 'f', 'lanthanoid', 9, 5, undefined, LANTHANOID_NOTE],
  [59, 'Pr', 'Praseodymium', 6, null, 'f', 'lanthanoid', 9, 6, undefined, LANTHANOID_NOTE],
  [60, 'Nd', 'Neodymium', 6, null, 'f', 'lanthanoid', 9, 7, undefined, LANTHANOID_NOTE],
  [61, 'Pm', 'Promethium', 6, null, 'f', 'lanthanoid', 9, 8, undefined, LANTHANOID_NOTE],
  [62, 'Sm', 'Samarium', 6, null, 'f', 'lanthanoid', 9, 9, undefined, LANTHANOID_NOTE],
  [63, 'Eu', 'Europium', 6, null, 'f', 'lanthanoid', 9, 10, undefined, LANTHANOID_NOTE],
  [64, 'Gd', 'Gadolinium', 6, null, 'f', 'lanthanoid', 9, 11, undefined, LANTHANOID_NOTE],
  [65, 'Tb', 'Terbium', 6, null, 'f', 'lanthanoid', 9, 12, undefined, LANTHANOID_NOTE],
  [66, 'Dy', 'Dysprosium', 6, null, 'f', 'lanthanoid', 9, 13, undefined, LANTHANOID_NOTE],
  [67, 'Ho', 'Holmium', 6, null, 'f', 'lanthanoid', 9, 14, undefined, LANTHANOID_NOTE],
  [68, 'Er', 'Erbium', 6, null, 'f', 'lanthanoid', 9, 15, undefined, LANTHANOID_NOTE],
  [69, 'Tm', 'Thulium', 6, null, 'f', 'lanthanoid', 9, 16, undefined, LANTHANOID_NOTE],
  [70, 'Yb', 'Ytterbium', 6, null, 'f', 'lanthanoid', 9, 17, undefined, LANTHANOID_NOTE],
  [71, 'Lu', 'Lutetium', 6, null, 'd', 'lanthanoid', 9, 18, undefined, LANTHANOID_NOTE],
  [72, 'Hf', 'Hafnium', 6, 4, 'd', 'transition-metal', 6, 4],
  [73, 'Ta', 'Tantalum', 6, 5, 'd', 'transition-metal', 6, 5],
  [74, 'W', 'Tungsten', 6, 6, 'd', 'transition-metal', 6, 6],
  [75, 'Re', 'Rhenium', 6, 7, 'd', 'transition-metal', 6, 7],
  [76, 'Os', 'Osmium', 6, 8, 'd', 'transition-metal', 6, 8],
  [77, 'Ir', 'Iridium', 6, 9, 'd', 'transition-metal', 6, 9],
  [78, 'Pt', 'Platinum', 6, 10, 'd', 'transition-metal', 6, 10],
  [79, 'Au', 'Gold', 6, 11, 'd', 'transition-metal', 6, 11],
  [80, 'Hg', 'Mercury', 6, 12, 'd', 'transition-metal', 6, 12],
  [81, 'Tl', 'Thallium', 6, 13, 'p', 'post-transition', 6, 13],
  [82, 'Pb', 'Lead', 6, 14, 'p', 'post-transition', 6, 14],
  [83, 'Bi', 'Bismuth', 6, 15, 'p', 'post-transition', 6, 15],
  [84, 'Po', 'Polonium', 6, 16, 'p', 'post-transition', 6, 16, undefined, POLONIUM_NOTE],
  [85, 'At', 'Astatine', 6, 17, 'p', 'halogen', 6, 17, undefined, ASTATINE_NOTE],
  [86, 'Rn', 'Radon', 6, 18, 'p', 'noble-gas', 6, 18],

  // Period 7 (main body cols 1-2, detached 89-103 in row 10 cols 4-18, main body cols 4-18)
  [87, 'Fr', 'Francium', 7, 1, 's', 'alkali-metal', 7, 1],
  [88, 'Ra', 'Radium', 7, 2, 's', 'alkaline-earth', 7, 2],
  [89, 'Ac', 'Actinium', 7, null, 'f', 'actinoid', 10, 4, undefined, ACTINOID_NOTE],
  [90, 'Th', 'Thorium', 7, null, 'f', 'actinoid', 10, 5, undefined, ACTINOID_NOTE],
  [91, 'Pa', 'Protactinium', 7, null, 'f', 'actinoid', 10, 6, undefined, ACTINOID_NOTE],
  [92, 'U', 'Uranium', 7, null, 'f', 'actinoid', 10, 7, undefined, ACTINOID_NOTE],
  [93, 'Np', 'Neptunium', 7, null, 'f', 'actinoid', 10, 8, undefined, ACTINOID_NOTE],
  [94, 'Pu', 'Plutonium', 7, null, 'f', 'actinoid', 10, 9, undefined, ACTINOID_NOTE],
  [95, 'Am', 'Americium', 7, null, 'f', 'actinoid', 10, 10, undefined, ACTINOID_NOTE],
  [96, 'Cm', 'Curium', 7, null, 'f', 'actinoid', 10, 11, undefined, ACTINOID_NOTE],
  [97, 'Bk', 'Berkelium', 7, null, 'f', 'actinoid', 10, 12, undefined, ACTINOID_NOTE],
  [98, 'Cf', 'Californium', 7, null, 'f', 'actinoid', 10, 13, undefined, ACTINOID_NOTE],
  [99, 'Es', 'Einsteinium', 7, null, 'f', 'actinoid', 10, 14, undefined, ACTINOID_NOTE],
  [100, 'Fm', 'Fermium', 7, null, 'f', 'actinoid', 10, 15, undefined, ACTINOID_NOTE],
  [101, 'Md', 'Mendelevium', 7, null, 'f', 'actinoid', 10, 16, undefined, ACTINOID_NOTE],
  [102, 'No', 'Nobelium', 7, null, 'f', 'actinoid', 10, 17, undefined, ACTINOID_NOTE],
  [103, 'Lr', 'Lawrencium', 7, null, 'd', 'actinoid', 10, 18, undefined, ACTINOID_NOTE],
  [104, 'Rf', 'Rutherfordium', 7, 4, 'd', 'transition-metal', 7, 4],
  [105, 'Db', 'Dubnium', 7, 5, 'd', 'transition-metal', 7, 5],
  [106, 'Sg', 'Seaborgium', 7, 6, 'd', 'transition-metal', 7, 6],
  [107, 'Bh', 'Bohrium', 7, 7, 'd', 'transition-metal', 7, 7],
  [108, 'Hs', 'Hassium', 7, 8, 'd', 'transition-metal', 7, 8],
  [109, 'Mt', 'Meitnerium', 7, 9, 'd', 'unknown', 7, 9, undefined, SUPERHEAVY_NOTE],
  [110, 'Ds', 'Darmstadtium', 7, 10, 'd', 'unknown', 7, 10, undefined, SUPERHEAVY_NOTE],
  [111, 'Rg', 'Roentgenium', 7, 11, 'd', 'unknown', 7, 11, undefined, SUPERHEAVY_NOTE],
  [112, 'Cn', 'Copernicium', 7, 12, 'd', 'unknown', 7, 12, undefined, SUPERHEAVY_NOTE],
  [113, 'Nh', 'Nihonium', 7, 13, 'p', 'unknown', 7, 13, undefined, SUPERHEAVY_NOTE],
  [114, 'Fl', 'Flerovium', 7, 14, 'p', 'unknown', 7, 14, undefined, SUPERHEAVY_NOTE],
  [115, 'Mc', 'Moscovium', 7, 15, 'p', 'unknown', 7, 15, undefined, SUPERHEAVY_NOTE],
  [116, 'Lv', 'Livermorium', 7, 16, 'p', 'unknown', 7, 16, undefined, SUPERHEAVY_NOTE],
  [117, 'Ts', 'Tennessine', 7, 17, 'p', 'unknown', 7, 17, undefined, SUPERHEAVY_NOTE],
  [118, 'Og', 'Oganesson', 7, 18, 'p', 'unknown', 7, 18, undefined, SUPERHEAVY_NOTE],
]

export const ELEMENTS: readonly ElementIdentity[] = RAW_ELEMENTS.map(
  ([atomicNumber, symbol, name, period, group, block, familyId, row, column, aliases, conventionNote]) => ({
    atomicNumber,
    symbol,
    name,
    aliases: aliases ?? [],
    period,
    group,
    block,
    familyId,
    layout: { row, column },
    sourceIds:
      familyId === 'lanthanoid' || familyId === 'actinoid' || (aliases && aliases.length > 0)
        ? SERIES_SOURCES
        : CORE_SOURCES,
    ...(conventionNote ? { conventionNote } : {}),
  }),
)

export const ELEMENTS_BY_Z: ReadonlyMap<number, ElementIdentity> = new Map(
  ELEMENTS.map((element) => [element.atomicNumber, element]),
)

export const ELEMENTS_BY_SYMBOL: ReadonlyMap<string, ElementIdentity> = new Map(
  ELEMENTS.map((element) => [element.symbol.toLowerCase(), element]),
)

export const FULL_ELEMENTS: readonly ElementRecord[] = ELEMENTS.map((identity) => ({
  ...identity,
  properties: ELEMENT_PROPERTIES[identity.atomicNumber],
}))

export const FULL_ELEMENTS_BY_Z: ReadonlyMap<number, ElementRecord> = new Map(
  FULL_ELEMENTS.map((element) => [element.atomicNumber, element]),
)

export const FULL_ELEMENTS_BY_SYMBOL_EXACT: ReadonlyMap<string, ElementRecord> = new Map(
  FULL_ELEMENTS.map((element) => [element.symbol, element]),
)

export const DEFAULT_SELECTED_Z = 6 // Carbon
