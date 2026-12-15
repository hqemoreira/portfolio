import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CaseSection, CaseShell, TelemetryRail } from '../../components/CaseShell'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { COMMERCIAL_PATH_CASE, SITE_TITLE } from '../../copy'
import { t } from '../../theme'

function Paras({ paras, c }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {paras.map((para) => (
        <p key={para.slice(0, 48)} style={{ fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8, margin: 0 }}>
          {para}
        </p>
      ))}
    </div>
  )
}

function BulletList({ items, c }) {
  return (
    <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8 }}>
      {items.map((item) => (
        <li key={item.slice(0, 40)} style={{ marginBottom: 6 }}>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function CommercialPathCase({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone, tablet, narrow } = useBreakpoint()
  const study = COMMERCIAL_PATH_CASE

  useEffect(() => {
    document.title = 'Commercial Path — Professional expertise · Henrique Moreira'
    const meta = document.querySelector('meta[name="description"]')
    const previous = meta?.getAttribute('content')
    if (meta) meta.setAttribute('content', study.subline)
    return () => {
      document.title = SITE_TITLE
      if (meta && previous) meta.setAttribute('content', previous)
    }
  }, [study.subline])

  const rail = (
    <TelemetryRail
      isLight={isLight}
      rows={[
        { label: 'Kind', value: 'Professional expertise · methodology' },
        { label: 'Domain', value: 'International B2B commercial excellence' },
        { label: 'Stages', value: 'Understand → Assess → Validate → Execute → Improve' },
        { label: 'Form', value: 'Decision & execution framework' },
        { label: 'Private app', value: 'Offline · not hosted here' },
        { label: 'Educational', value: 'Selected edition at /commercial-path' },
        { label: 'Posture', value: 'Non-commercial · not a product for sale' },
      ]}
      cta={
        <Link
          to="/commercial-path"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: '11px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: c.amber,
            textDecoration: 'none',
            minHeight: 44,
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          Open educational edition →
        </Link>
      }
    />
  )

  return (
    <CaseShell theme={theme}>
      <article
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          paddingTop: phone ? 'max(88px, calc(64px + env(safe-area-inset-top)))' : 110,
          paddingBottom: phone ? 'max(32px, env(safe-area-inset-bottom))' : 48,
          paddingLeft: phone ? 'max(16px, env(safe-area-inset-left))' : tablet ? 28 : 40,
          paddingRight: phone ? 'max(16px, env(safe-area-inset-right))' : tablet ? 28 : 40,
        }}
      >
        <Link
          to="/#commercial-expertise"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            letterSpacing: '0.2em',
            color: c.quiet,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
            marginBottom: 20,
          }}
        >
          ← Home
        </Link>

        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            letterSpacing: phone ? '0.16em' : '0.32em',
            color: c.amber,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          {study.eyebrow}
        </div>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: phone ? '42px' : 'clamp(40px, 6vw, 72px)',
            fontWeight: 200,
            fontStyle: 'italic',
            color: c.ink,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            marginBottom: 16,
          }}
        >
          {study.title}
        </h1>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontSize: phone ? '16px' : 'clamp(16px, 2vw, 20px)',
            fontStyle: 'italic',
            color: c.body,
            maxWidth: '640px',
            lineHeight: 1.55,
            marginBottom: phone ? 28 : 36,
          }}
        >
          {study.subline}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: narrow ? '1fr' : 'minmax(0, 1fr) 240px',
            gap: phone ? 28 : 40,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: phone ? 28 : 36, minWidth: 0 }}>
            <CaseSection id="origin" label={study.origin.label} accent={c.amber}>
              <Paras paras={study.origin.paras} c={c} />
            </CaseSection>

            <CaseSection id="challenges" label={study.challenges.label} accent={c.amber}>
              <Paras paras={study.challenges.paras} c={c} />
              <div style={{ marginTop: 12 }}>
                <BulletList items={study.challenges.items} c={c} />
              </div>
            </CaseSection>

            <CaseSection id="methodology" label={study.methodology.label} accent={c.amber}>
              <Paras paras={study.methodology.paras} c={c} />
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: phone ? '11px' : '12px',
                  letterSpacing: '0.08em',
                  color: c.ink,
                  lineHeight: 1.7,
                  margin: '16px 0 0',
                  textTransform: 'uppercase',
                }}
              >
                {study.methodology.stages.join(' → ')}
              </p>
            </CaseSection>

            <CaseSection id="demonstrates" label={study.demonstrates.label} accent={c.amber}>
              <BulletList items={study.demonstrates.items} c={c} />
            </CaseSection>

            <CaseSection id="purpose" label={study.purpose.label} accent={c.amber}>
              <Paras paras={study.purpose.paras} c={c} />
              {study.educationalCta ? (
                <div style={{ marginTop: 18 }}>
                  <Link
                    to={study.educationalCta.href}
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
                    {study.educationalCta.label} →
                  </Link>
                  <p style={{ fontFamily: "'Lora', serif", fontSize: '13px', color: c.quiet, margin: '8px 0 0', lineHeight: 1.6 }}>
                    {study.educationalCta.note}
                  </p>
                </div>
              ) : null}
            </CaseSection>

            <CaseSection id="limitations" label={study.limitations.label} accent={c.amber}>
              <BulletList items={study.limitations.items} c={c} />
            </CaseSection>
          </div>

          {!narrow ? rail : null}
        </div>

        {narrow ? <div style={{ marginTop: 32 }}>{rail}</div> : null}
      </article>
    </CaseShell>
  )
}
