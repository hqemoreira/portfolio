import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE_TITLE } from '../../copy'
import { exerciseBySlug, themeById } from '../../data/commercial-path'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { t } from '../../theme'
import { CpBody, CpEyebrow, CpLead, CpSectionLabel, CpShell, CpTitle, ResourceLink } from './CpShell'
import { resourceHref } from './cpUtils'

export default function CommercialPathExercise({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone } = useBreakpoint()
  const { slug } = useParams()
  const ex = exerciseBySlug(slug)
  const th = ex ? themeById(ex.theme) : null
  const b = ex?.body || {}

  useEffect(() => {
    const current = exerciseBySlug(slug)
    if (!current) {
      document.title = 'Worksheet not found · Commercial Path'
      return
    }
    document.title = `${current.title} · Commercial Path`
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    if (meta) meta.setAttribute('content', current.description)
    return () => {
      document.title = SITE_TITLE
      if (meta && previous) meta.setAttribute('content', previous)
    }
  }, [slug])

  if (!ex) {
    return (
      <CpShell theme={theme}>
        <CpTitle phone={phone} c={c}>
          Worksheet not found
        </CpTitle>
        <Link to="/commercial-path" style={{ color: c.amber }}>
          Back to educational edition
        </Link>
      </CpShell>
    )
  }

  return (
    <CpShell theme={theme}>
      <CpEyebrow c={c}>
        Worksheet{ex.time ? ` · ${ex.time}` : ''}
        {th ? ` · ${th.title}` : ''}
      </CpEyebrow>
      <CpTitle phone={phone} c={c}>
        {ex.title}
      </CpTitle>
      <CpLead c={c}>{ex.description}</CpLead>
      {ex.outcome ? (
        <p style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.body, marginBottom: 20 }}>
          <strong style={{ color: c.ink, fontWeight: 600 }}>Outcome:</strong> {ex.outcome}
        </p>
      ) : null}

      {ex.pairedWith ? (
        <div
          style={{
            borderTop: `1px solid ${c.divider}`,
            borderBottom: `1px solid ${c.divider}`,
            padding: '16px 0',
            marginBottom: 8,
          }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.18em', color: c.amber, textTransform: 'uppercase', marginBottom: 8 }}>
            Related pair · application
          </div>
          <CpBody c={c}>Use this worksheet for practical application. The paired article provides the educational explanation. Both stay independently accessible.</CpBody>
          <Link
            to={resourceHref(ex.pairedWith)}
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: '13px',
              color: c.amber,
              textDecoration: 'none',
              display: 'inline-flex',
              minHeight: 44,
              alignItems: 'center',
            }}
          >
            Open paired article: {ex.pairedWith.title} →
          </Link>
        </div>
      ) : null}

      <CpSectionLabel c={c}>Purpose</CpSectionLabel>
      <CpBody c={c}>{b.purpose}</CpBody>
      {b.formula ? (
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: c.ink, lineHeight: 1.6, margin: '12px 0' }}>
          Formula: {b.formula}
        </p>
      ) : null}

      <CpSectionLabel c={c}>Steps</CpSectionLabel>
      <ol style={{ margin: 0, paddingLeft: 20, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
        {(b.steps || []).map((s) => (
          <li key={s.slice(0, 48)} style={{ marginBottom: 8 }}>
            {s}
          </li>
        ))}
      </ol>

      <CpSectionLabel c={c}>Worksheet fields</CpSectionLabel>
      <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
        {(b.fields || []).map((f) => (
          <li key={f.id || f.label} style={{ marginBottom: 6 }}>
            <strong style={{ color: c.ink, fontWeight: 600 }}>{f.label}</strong>
          </li>
        ))}
      </ul>

      {b.output ? (
        <>
          <CpSectionLabel c={c}>Output</CpSectionLabel>
          <CpBody c={c}>{b.output}</CpBody>
        </>
      ) : null}
      {b.tip ? (
        <p style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.quiet, lineHeight: 1.7, marginTop: 16, maxWidth: '60ch' }}>
          Tip: {b.tip}
        </p>
      ) : null}

      {(ex.related || []).length ? (
        <>
          <CpSectionLabel c={c}>Related resources</CpSectionLabel>
          {ex.related.map((r) => (
            <ResourceLink key={r.id} item={r} c={c} />
          ))}
        </>
      ) : null}

      {th ? (
        <div style={{ marginTop: 28 }}>
          <Link to={`/commercial-path/themes/${th.id}`} style={{ color: c.quiet, fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.14em', textDecoration: 'none' }}>
            ← {th.title}
          </Link>
        </div>
      ) : null}
    </CpShell>
  )
}
