import { ArrowDown, ArrowUp, ArrowUpDown, Star } from 'lucide-react'
import { FAMILY_MAP } from '../data/sources'
import { convertEnergy, energyUnitLabel, formatNumber } from '../domain/quantities'
import type { ElementRecord, SortDirection, SortField, UnitPreferences } from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'

interface ElementListProps {
  elements: readonly ElementRecord[]
  selectedZ: number
  favoriteZs: ReadonlySet<number>
  sortField: SortField
  sortDirection: SortDirection
  unitPrefs: UnitPreferences
  onToggleSort: (field: SortField) => void
  onSelect: (z: number) => void
  onToggleFavorite: (z: number) => void
}

function SortIcon({
  field,
  activeField,
  direction,
}: {
  field: SortField
  activeField: SortField
  direction: SortDirection
}) {
  if (field !== activeField) return <ArrowUpDown size={13} aria-hidden="true" />
  return direction === 'asc' ? (
    <ArrowUp size={13} aria-hidden="true" />
  ) : (
    <ArrowDown size={13} aria-hidden="true" />
  )
}

export function ElementList({
  elements,
  selectedZ,
  favoriteZs,
  sortField,
  sortDirection,
  unitPrefs,
  onToggleSort,
  onSelect,
  onToggleFavorite,
}: ElementListProps) {
  return (
    <div className={styles.listWrap}>
      <table className={styles.listTable} aria-label="Periodic table elements list">
        <thead>
          <tr>
            <th scope="col">
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('atomicNumber')}
              >
                Z <SortIcon field="atomicNumber" activeField={sortField} direction={sortDirection} />
              </button>
            </th>
            <th scope="col">
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('symbol')}
              >
                Symbol <SortIcon field="symbol" activeField={sortField} direction={sortDirection} />
              </button>
            </th>
            <th scope="col">
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('name')}
              >
                Name <SortIcon field="name" activeField={sortField} direction={sortDirection} />
              </button>
            </th>
            <th scope="col">Family</th>
            <th scope="col" className={styles.hideMobile}>
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('abridgedWeight')}
              >
                Weight{' '}
                <SortIcon
                  field="abridgedWeight"
                  activeField={sortField}
                  direction={sortDirection}
                />
              </button>
            </th>
            <th scope="col" className={styles.hideMobile}>
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('electronegativity')}
              >
                EN{' '}
                <SortIcon
                  field="electronegativity"
                  activeField={sortField}
                  direction={sortDirection}
                />
              </button>
            </th>
            <th scope="col" className={styles.hideMobile}>
              <button
                type="button"
                className={styles.sortBtn}
                onClick={() => onToggleSort('ionizationEnergy')}
              >
                1st IE ({energyUnitLabel(unitPrefs.energy)}){' '}
                <SortIcon
                  field="ionizationEnergy"
                  activeField={sortField}
                  direction={sortDirection}
                />
              </button>
            </th>
            <th scope="col" aria-label="Favorite" />
          </tr>
        </thead>
        <tbody>
          {elements.map((element) => {
            const isSelected = element.atomicNumber === selectedZ
            const isFav = favoriteZs.has(element.atomicNumber)
            const family = FAMILY_MAP.get(element.familyId)
            const famClass = styles[`fam-${element.familyId}`]
            const ie = element.properties.ionizationEnergyEv
            const ieDisplay =
              ie !== null
                ? formatNumber(
                    convertEnergy(ie.value, unitPrefs.energy),
                    unitPrefs.energy === 'eV' ? 2 : 0,
                  )
                : 'N/A'

            return (
              <tr
                key={element.atomicNumber}
                className={`${styles.listRow} ${isSelected ? styles.listRowSelected : ''}`}
                onClick={() => onSelect(element.atomicNumber)}
              >
                <td className={styles.tabular}>{element.atomicNumber}</td>
                <td>
                  <span className={`${styles.symbolPill} ${famClass}`}>{element.symbol}</span>
                </td>
                <td>
                  <button
                    type="button"
                    className={styles.listSelectBtn}
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelect(element.atomicNumber)
                    }}
                  >
                    <span>{element.name}</span>
                  </button>
                  {element.aliases.length > 0 && (
                    <span className={styles.aliasLine}> ({element.aliases.join(', ')})</span>
                  )}
                </td>
                <td>
                  <span className={`${styles.familyBadge} ${famClass}`}>
                    {family?.shortLabel ?? element.familyId}
                  </span>
                </td>
                <td className={`${styles.tabular} ${styles.hideMobile}`}>
                  {element.properties.abridgedWeight
                    ? formatNumber(element.properties.abridgedWeight.value, 4)
                    : 'None'}
                </td>
                <td className={`${styles.tabular} ${styles.hideMobile}`}>
                  {element.properties.electronegativityPauling !== null
                    ? formatNumber(element.properties.electronegativityPauling, 2)
                    : '—'}
                </td>
                <td className={`${styles.tabular} ${styles.hideMobile}`}>{ieDisplay}</td>
                <td>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    aria-pressed={isFav}
                    aria-label={
                      isFav ? `Remove ${element.name} from favorites` : `Favorite ${element.name}`
                    }
                    onClick={(e) => {
                      e.stopPropagation()
                      onToggleFavorite(element.atomicNumber)
                    }}
                  >
                    <Star size={14} fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
