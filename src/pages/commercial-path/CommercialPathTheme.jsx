import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { SITE_TITLE } from '../../copy'
import { manifest, resourcesForTheme, themeById } from '../../data/commercial-path'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { t } from '../../theme'
import { CpBody, CpEyebrow, CpLead, CpSectionLabel, CpShell, CpTitle, ResourceLink } from './CpShell'

export default function CommercialPathTheme({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone } = useBreakpoint()
  const { themeId } = useParams()
  const th = themeById(themeId)
  const { articles: arts, exercises: exs } = resourcesForTheme(themeId)
  const adjacent = themeId === 'sales-gtm' ? manifest.theme3Adjacent || [] : []

  useEffect(() => {
    if (!th) {
      document.title = 'Theme not found · Commercial Path'
      return
    }
    document.title = `${th.title} · Commercial Path`
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    if (meta) meta.setAttribute('content', th.blurb)
    return () => {
      document.title = SITE_TITLE
      if (meta && previous) meta.setAttribute('content', previous)
    }
  }, [th])

  if (!th) {
    return (
      <CpShell theme={theme}>
        <CpTitle phone={phone} c={c}>
          Theme not found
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
        {th.primary ? 'Primary theme' : 'Supporting topic'}
        {th.adjacentOnly ? ' · selective coverage' : ''}
      </CpEyebrow>
      <CpTitle phone={phone} c={c}>
        {th.title}
      </CpTitle>
      <CpLead c={c}>{th.blurb}</CpLead>

      {th.hasDirectCoverage ? (
        <>
          <CpSectionLabel c={c}>Articles</CpSectionLabel>
          {arts.length ? arts.map((a) => <ResourceLink key={a.id} item={a} c={c} />) : <CpBody c={c}>No articles in this theme.</CpBody>}
          <CpSectionLabel c={c}>Worksheets</CpSectionLabel>
          {exs.length ? exs.map((e) => <ResourceLink key={e.id} item={e} c={c} />) : <CpBody c={c}>No worksheets in this theme.</CpBody>}
        </>
      ) : th.id === 'sales-gtm' ? (
        <>
          <CpSectionLabel c={c}>Dedicated coverage in Edition 1.0</CpSectionLabel>
          <CpBody c={c}>
            There are no dedicated Sales & Go-to-Market articles or worksheets in this edition. That gap is intentional — useful material over category fill. Route-to-market, selling-mode fit and scarce commercial attention remain candidates for a later pack.
          </CpBody>

          <CpSectionLabel c={c}>Related resources from other themes</CpSectionLabel>
          <CpBody c={c}>
            These approved resources support adjacent aspects of sales and go-to-market work. They are not Theme 3 membership and do not claim comprehensive GTM coverage.
          </CpBody>
          {adjacent.map((item) => (
            <ResourceLink
              key={item.id}
              item={item}
              c={c}
              note={`Adjacent · ${item.reason}`}
            />
          ))}
          <div style={{ marginTop: 24 }}>
            <Link
              to="/commercial-path/themes/price-negotiate"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: c.amber,
                textDecoration: 'none',
                display: 'inline-flex',
                minHeight: 44,
                alignItems: 'center',
              }}
            >
              Open Price, Negotiate & Win Business →
            </Link>
          </div>
        </>
      ) : (
        <CpBody c={c}>Supporting topic — intentionally light in Edition 1.0. No dedicated resources yet.</CpBody>
      )}
    </CpShell>
  )
}
