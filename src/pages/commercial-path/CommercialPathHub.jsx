import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SITE_TITLE } from '../../copy'
import { articles, exercises, manifest } from '../../data/commercial-path'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { t } from '../../theme'
import { CpBody, CpEyebrow, CpLead, CpSectionLabel, CpShell, CpTitle, ResourceLink } from './CpShell'

export default function CommercialPathHub({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone } = useBreakpoint()
  const primary = (manifest.themes || []).filter((th) => th.primary)
  const supporting = (manifest.themes || []).filter((th) => th.supporting)
  const pairArticle = articles.find((a) => a.id === 'ext-art-negotiation-prep')
  const pairSheet = exercises.find((e) => e.id === 'ext-ex-negotiation-sheet')

  useEffect(() => {
    document.title = 'Commercial Path — Educational edition · Henrique Moreira'
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    if (meta) {
      meta.setAttribute(
        'content',
        'Curated educational articles and worksheets on international B2B commercial judgement — for founders, specialists and small businesses.'
      )
    }
    return () => {
      document.title = SITE_TITLE
      if (meta && previous) meta.setAttribute('content', previous)
    }
  }, [])

  return (
    <CpShell theme={theme}>
      <CpEyebrow c={c}>Educational edition · {manifest.publishedCount} resources</CpEyebrow>
      <CpTitle phone={phone} c={c}>
        {manifest.identity?.brand || 'Commercial Path'}
      </CpTitle>
      <CpLead c={c}>
        {manifest.identity?.descriptor}. {manifest.identity?.promise}
      </CpLead>
      <CpBody c={c}>{manifest.identity?.principle}</CpBody>
      <CpBody c={c}>
        This edition helps non-commercial specialists, founders, technical and product professionals, and small businesses develop commercial understanding and capabilities. It is a selected educational collection — not the complete private playbook.
      </CpBody>
      <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.12em', color: c.quiet, margin: '8px 0 0' }}>
        No registration · Read-only · Personal reskilling / non-commercial
      </p>

      <CpSectionLabel c={c}>Primary themes</CpSectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {primary.map((th) => (
          <Link
            key={th.id}
            to={`/commercial-path/themes/${th.id}`}
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              padding: '18px 0',
              borderBottom: `1px solid ${c.divider}`,
              minHeight: 44,
            }}
          >
            <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '18px', color: c.ink, marginBottom: 6 }}>{th.title}</div>
            <div style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.body, lineHeight: 1.65, maxWidth: '62ch' }}>{th.blurb}</div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '8px',
                letterSpacing: '0.14em',
                color: th.hasDirectCoverage ? c.amber : c.quiet,
                marginTop: 10,
                textTransform: 'uppercase',
              }}
            >
              {th.hasDirectCoverage
                ? `${th.articleCount} article${th.articleCount === 1 ? '' : 's'} · ${th.exerciseCount} worksheet${th.exerciseCount === 1 ? '' : 's'}`
                : 'Honest gap · adjacent resources from other themes'}
            </div>
          </Link>
        ))}
      </div>

      <CpSectionLabel c={c}>Supporting topics</CpSectionLabel>
      {supporting.map((th) => (
        <Link
          key={th.id}
          to={`/commercial-path/themes/${th.id}`}
          style={{
            display: 'block',
            textDecoration: 'none',
            color: 'inherit',
            padding: '14px 0',
            borderBottom: `1px solid ${c.divider}`,
            minHeight: 44,
          }}
        >
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '16px', color: c.ink }}>{th.title}</div>
          <div style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.body, lineHeight: 1.6, marginTop: 4 }}>{th.blurb}</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.14em', color: c.quiet, marginTop: 8, textTransform: 'uppercase' }}>
            {th.hasDirectCoverage
              ? `${th.articleCount} article${th.articleCount === 1 ? '' : 's'} · ${th.exerciseCount} worksheet${th.exerciseCount === 1 ? '' : 's'}`
              : 'Light / planned'}
          </div>
        </Link>
      ))}

      {pairArticle && pairSheet ? (
        <>
          <CpSectionLabel c={c}>Featured pair — negotiation</CpSectionLabel>
          <CpBody c={c}>
            The article explains how to prepare trades instead of donating margin. The worksheet is the practical prep sheet. Both are independently usable and cross-linked.
          </CpBody>
          <ResourceLink item={pairArticle} c={c} primary note="Explanation" />
          <ResourceLink item={pairSheet} c={c} primary note="Application" />
        </>
      ) : null}

      <CpSectionLabel c={c}>All worksheets</CpSectionLabel>
      {exercises.map((ex) => (
        <ResourceLink key={ex.id} item={ex} c={c} />
      ))}

      <div style={{ marginTop: 40 }}>
        <Link
          to="/work/commercial-path"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '12px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: c.amber,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
          }}
        >
          Professional expertise & methodology →
        </Link>
      </div>
    </CpShell>
  )
}
