export interface ExportSessionPayload {
  readonly moduleId: 'OL-06'
  readonly engineVersion: '1.0.0'
  readonly algorithmId: string
  readonly algorithmTitle: string
  readonly exportedAt: string
  readonly inputSummary: string
  readonly metrics: Readonly<Record<string, string | number>>
  readonly invariant: string
  readonly notes?: string
}

export function buildMarkdownLessonReport(payload: ExportSessionPayload): string {
  const metricRows = Object.entries(payload.metrics)
    .map(([key, val]) => `| ${key} | ${val} |`)
    .join('\n')

  return [
    `# OpenLab OL-06 — ${payload.algorithmTitle}`,
    '',
    `- **Module:** ${payload.moduleId} (Algorithm Studio)`,
    `- **Algorithm ID:** \`${payload.algorithmId}\``,
    `- **Engine Version:** ${payload.engineVersion}`,
    `- **Exported:** ${payload.exportedAt}`,
    '',
    '## Input',
    '',
    '```text',
    payload.inputSummary,
    '```',
    '',
    '## Measured Semantic Metrics',
    '',
    '| Metric | Value |',
    '|---|---:|',
    metricRows,
    '',
    '## Key Invariant',
    '',
    payload.invariant,
    ...(payload.notes ? ['', '## Notes', '', payload.notes] : []),
    '',
  ].join('\n')
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, '_')
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = safeName
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
