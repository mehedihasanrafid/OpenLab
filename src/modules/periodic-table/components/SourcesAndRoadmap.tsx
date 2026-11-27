import { BookOpen, CheckCircle2, Construction, ExternalLink } from 'lucide-react'
import { FULL_ELEMENTS } from '../data/elements'
import { DATASET_META, SOURCES } from '../data/sources'
import { DEFAULT_UNIT_PREFS, NUMERIC_PROPERTIES } from '../domain/quantities'
import type { DatasetValidationReport } from '../domain/types'
import styles from '../styles/PeriodicTable.module.css'

interface SourcesAndRoadmapProps {
  validation: DatasetValidationReport
}

export function SourcesAndRoadmap({ validation }: SourcesAndRoadmapProps) {
  const configCount = FULL_ELEMENTS.filter((el) => el.properties.electronConfig !== null).length
  const predictedStateCount = FULL_ELEMENTS.filter(
    (el) => el.properties.standardState?.status === 'predicted',
  ).length

  const coverageRows = [
    {
      label: 'Ground-state config (NIST ASD)',
      avail: configCount,
      note: '',
    },
    {
      label: 'Standard state (PubChem)',
      avail: 118,
      note: ` (${predictedStateCount} predicted)`,
    },
    ...NUMERIC_PROPERTIES.map((prop) => {
      let avail = 0
      for (const el of FULL_ELEMENTS) {
        if (prop.getDisplayValue(el, DEFAULT_UNIT_PREFS) !== null) avail += 1
      }
      return {
        label: prop.label,
        avail,
        note: '',
      }
    }),
  ]

  return (
    <section
      id="sources-and-roadmap"
      className={styles.infoGrid}
      aria-label="Data sources and coverage"
    >
      <div className={styles.infoCard}>
        <h2>
          <BookOpen size={17} aria-hidden="true" />
          Authoritative Data Provenance (v{DATASET_META.datasetVersion})
        </h2>
        <p>
          All element identities, standard atomic weights, ground-state electron configurations,
          ionization energies, and physical properties are parsed directly from public scientific
          authorities. Unavailable measurements are preserved as <code>null</code> and never
          fabricated.
        </p>

        <div className={styles.integrityPill}>
          <CheckCircle2 size={15} aria-hidden="true" />
          <span>
            {validation.valid
              ? `${validation.elementCount} / 118 identities validated · ${configCount} NIST configurations · 0 schema errors`
              : `Dataset check reported ${validation.issues.length} issue(s)`}
          </span>
        </div>

        {SOURCES.map((source) => (
          <article key={source.id} className={styles.sourceItem}>
            <a
              className={styles.sourceTitle}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{source.title}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
            <p className={styles.sourceMeta}>
              {source.authority} · {source.release} · {source.licence} · Verified{' '}
              {source.accessedOn}
            </p>
            <p className={styles.sourceScope}>{source.scope}</p>
            <p className={styles.sourceMeta}>{source.notes}</p>
          </article>
        ))}
      </div>

      <div className={styles.infoCard}>
        <h2>
          <CheckCircle2 size={17} aria-hidden="true" />
          Live Dataset Coverage &amp; Deferred Scope
        </h2>
        <p>
          Computed directly from the loaded 118-element dataset. Missing or predicted values are
          flagged honestly across overlays, comparisons, charts, and calculations.
        </p>

        <div className={styles.listWrap} style={{ marginBottom: 18 }}>
          <table className={styles.listTable} aria-label="Property dataset coverage">
            <thead>
              <tr>
                <th scope="col">Property</th>
                <th scope="col">Coverage</th>
                <th scope="col">Missing</th>
              </tr>
            </thead>
            <tbody>
              {coverageRows.map((row) => {
                const pct = Math.round((row.avail / 118) * 100)
                return (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td className={styles.tabular} style={{ minWidth: 150 }}>
                      <div>
                        <strong>{row.avail} / 118</strong> ({pct}%){row.note}
                      </div>
                      <div className={styles.barTrack} aria-hidden="true">
                        <div className={styles.barFill} style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                    <td className={styles.tabular}>{118 - row.avail}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <h3 className={styles.sectionLabel}>
          <Construction size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} />
          Deferred datasets &amp; advanced modules (not yet loaded)
        </h3>
        <ul className={styles.plannedList}>
          {DATASET_META.notYetLoaded.map((item) => (
            <li key={item.name} className={styles.plannedItem}>
              <span>
                <strong>{item.name}</strong> — {item.plannedSource}
              </span>
              <span className={styles.plannedStage}>Deferred</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
