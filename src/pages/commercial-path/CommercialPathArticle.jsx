import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE_TITLE } from '../../copy'
import { articleBySlug, themeById } from '../../data/commercial-path'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { t } from '../../theme'
import { CpBody, CpEyebrow, CpLead, CpSectionLabel, CpShell, CpTitle, ResourceLink } from './CpShell'
import { resourceHref } from './cpUtils'

function Block({ title, children, c }) {
  return (
    <section style={{ marginTop: 28, scrollMarginTop: 96 }}>
      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: '15px',
          letterSpacing: '0.04em',
          color: c.ink,
          margin: '0 0 10px',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

export default function CommercialPathArticle({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone } = useBreakpoint()
  const { slug } = useParams()
  const art = articleBySlug(slug)
  const th = art ? themeById(art.theme) : null
  const b = art?.body || {}

  useEffect(() => {
    const current = articleBySlug(slug)
    if (!current) {
      document.title = 'Article not found · Commercial Path'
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

  if (!art) {
    return (
      <CpShell theme={theme}>
        <CpTitle phone={phone} c={c}>
          Article not found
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
        Article{th ? ` · ${th.title}` : ''}
      </CpEyebrow>
      <CpTitle phone={phone} c={c}>
        {art.title}
      </CpTitle>
      <CpLead c={c}>{art.description}</CpLead>
      {(art.audience || []).length ? (
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', color: c.quiet, letterSpacing: '0.08em', marginBottom: 8 }}>
          Who this helps: {art.audience.join(' · ')}
        </p>
      ) : null}
      {art.outcome ? (
        <p style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.body, marginBottom: 20 }}>
          <strong style={{ color: c.ink, fontWeight: 600 }}>Practical outcome:</strong> {art.outcome}
        </p>
      ) : null}

      {art.pairedWith ? (
        <div
          style={{
            borderTop: `1px solid ${c.divider}`,
            borderBottom: `1px solid ${c.divider}`,
            padding: '16px 0',
            marginBottom: 8,
          }}
        >
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.18em', color: c.amber, textTransform: 'uppercase', marginBottom: 8 }}>
            Related pair · explanation
          </div>
          <CpBody c={c}>Read this article for the educational framing, then apply it with the paired worksheet. Both stay independently accessible.</CpBody>
          <Link
            to={resourceHref(art.pairedWith)}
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
            Open paired worksheet: {art.pairedWith.title} →
          </Link>
        </div>
      ) : null}

      <Block title="The problem" c={c}>
        <CpBody c={c}>{b.problem}</CpBody>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', color: c.ink, margin: '16px 0 8px' }}>Why it matters</h3>
        <CpBody c={c}>{b.whyItMatters}</CpBody>
      </Block>

      <Block title="Useful principles" c={c}>
        <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
          {(b.principles || []).map((p) => (
            <li key={p.name} style={{ marginBottom: 8 }}>
              <strong style={{ color: c.ink, fontWeight: 600 }}>{p.name}</strong> — {p.text}
            </li>
          ))}
        </ul>
      </Block>

      {(b.options || []).length ? (
        <Block title="Options and trade-offs" c={c}>
          <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
            {b.options.map((o) => (
              <li key={o.label} style={{ marginBottom: 8 }}>
                <strong style={{ color: c.ink, fontWeight: 600 }}>{o.label}</strong> — when: {o.when}. Trade-off: {o.tradeOff}.
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {b.example ? (
        <Block title={b.example.title || 'Example'} c={c}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.16em', color: c.quiet, textTransform: 'uppercase', marginBottom: 8 }}>
            {b.example.label || 'Illustrative / synthetic'}
          </p>
          <CpBody c={c}>{b.example.text}</CpBody>
        </Block>
      ) : null}

      <Block title="Common mistakes" c={c}>
        <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
          {(b.mistakes || []).map((m) => (
            <li key={m.slice(0, 40)} style={{ marginBottom: 6 }}>
              {m}
            </li>
          ))}
        </ul>
        {b.whenToAdapt ? (
          <>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', color: c.ink, margin: '16px 0 8px' }}>
              When conventional approaches need adaptation
            </h3>
            <CpBody c={c}>{b.whenToAdapt}</CpBody>
          </>
        ) : null}
      </Block>

      <Block title="Takeaway" c={c}>
        <CpBody c={c}>{b.takeaway}</CpBody>
        {b.nextAction ? (
          <CpBody c={c}>
            <strong style={{ color: c.ink, fontWeight: 600 }}>Next action:</strong> {b.nextAction}
          </CpBody>
        ) : null}
      </Block>

      {(art.related || []).length ? (
        <>
          <CpSectionLabel c={c}>Related resources</CpSectionLabel>
          {art.related.map((r) => (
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
