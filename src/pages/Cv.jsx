import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { cv } from '../../content/cv.js'
import { CV_PATH, NONCOMMERCIAL_LINE, SITE_TITLE } from '../copy'
import { useBreakpoint } from '../hooks/useBreakpoint'
import { t } from '../theme'

function SectionTitle({ children, color }) {
  return (
    <h2
      style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color,
        margin: '0 0 16px',
      }}
    >
      {children}
    </h2>
  )
}

export default function Cv({ theme = 'dark' }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone } = useBreakpoint()

  useEffect(() => {
    document.title = cv.meta.webTitle
    const meta = document.querySelector('meta[name="description"]')
    const canonical = document.querySelector('link[rel="canonical"]')
    const previousDescription = meta?.getAttribute('content')
    const previousCanonical = canonical?.getAttribute('href')
    if (meta) meta.setAttribute('content', cv.meta.webDescription)
    if (canonical) canonical.setAttribute('href', cv.meta.canonical)
    return () => {
      document.title = SITE_TITLE
      if (meta && previousDescription) meta.setAttribute('content', previousDescription)
      if (canonical && previousCanonical) canonical.setAttribute('href', previousCanonical)
    }
  }, [])

  return (
    <div className="cv-sheet" style={{ background: c.bg, minHeight: '100vh', color: c.body }}>
      <article
        style={{
          maxWidth: 760,
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          paddingTop: phone ? 'max(96px, calc(72px + env(safe-area-inset-top)))' : 120,
          paddingBottom: phone ? 'max(40px, env(safe-area-inset-bottom))' : 64,
          paddingLeft: phone ? 'max(16px, env(safe-area-inset-left))' : 28,
          paddingRight: phone ? 'max(16px, env(safe-area-inset-right))' : 28,
        }}
      >
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '9px', letterSpacing: '0.28em', textTransform: 'uppercase', color: c.amber, margin: '0 0 14px' }}>
          Curriculum vitae
        </p>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 200, fontStyle: 'italic', fontSize: phone ? '40px' : 'clamp(44px, 6vw, 64px)', letterSpacing: '-0.03em', lineHeight: 1.05, color: c.ink, margin: '0 0 14px' }}>
          {cv.name}
        </h1>
        <p style={{ fontFamily: "'Syne', sans-serif", fontSize: phone ? '14px' : '16px', fontWeight: 700, letterSpacing: '0.01em', color: c.ink, lineHeight: 1.4, margin: '0 0 18px', maxWidth: 680 }}>
          {cv.tagline}
        </p>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', lineHeight: 1.7, color: c.muted, margin: '0 0 18px' }}>
          {cv.location}
          <span aria-hidden="true"> · </span>
          <a href={cv.phoneHref} style={{ color: c.muted }}>{cv.phone}</a>
          <span aria-hidden="true"> · </span>
          <a href={cv.emailHref} style={{ color: c.muted }}>{cv.email}</a>
          <span aria-hidden="true"> · </span>
          <a href={cv.linkedinHref} style={{ color: c.muted }}>{cv.linkedinLabel}</a>
          <span aria-hidden="true"> · </span>
          <Link to="/" style={{ color: c.muted }}>{cv.websiteLabel}</Link>
        </p>
        <p className="cv-actions no-print" style={{ margin: '0 0 36px' }}>
          <a
            href={CV_PATH}
            download={cv.meta.pdfFilename}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 44,
              padding: '12px 18px',
              border: `1px solid ${c.amber}`,
              color: c.amber,
              textDecoration: 'none',
              fontFamily: "'Syne', sans-serif",
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            Download PDF
          </a>
        </p>

        <section className="cv-block" style={{ marginBottom: 36 }}>
          <SectionTitle color={c.amber}>Profile</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cv.profile.map((para) => (
              <p key={para.slice(0, 48)} style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.7, margin: 0 }}>
                {para}
              </p>
            ))}
          </div>
        </section>

        <section className="cv-block" style={{ marginBottom: 36 }}>
          <SectionTitle color={c.amber}>What I bring</SectionTitle>
          <ul style={{ margin: 0, paddingLeft: '1.15em', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {cv.whatIBring.map((item) => (
              <li key={item.label} style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.6 }}>
                <strong style={{ fontFamily: "'Syne', sans-serif", fontSize: '13px', fontWeight: 700, color: c.ink }}>
                  {item.label}:
                </strong>{' '}
                {item.detail}
              </li>
            ))}
          </ul>
        </section>

        <section className="cv-block" style={{ marginBottom: 36 }}>
          <SectionTitle color={c.amber}>Professional experience</SectionTitle>
          <p className="cv-employer" style={{ fontFamily: "'Syne', sans-serif", fontSize: '14px', fontWeight: 700, color: c.ink, margin: '0 0 4px' }}>
            {cv.employer.name}
          </p>
          <p style={{ fontFamily: "'Lora', serif", fontStyle: 'italic', fontSize: '14px', color: c.muted, margin: '0 0 16px' }}>
            {cv.employer.place}
          </p>
          <div className="cv-rail" style={{ borderLeft: `1px solid ${c.border}`, marginLeft: 4, paddingLeft: 18 }}>
            {cv.roles.map((role) => (
              <article key={role.title} className="cv-role" style={{ position: 'relative', marginBottom: 26 }}>
                <span className="cv-dot" aria-hidden="true" style={{ position: 'absolute', left: -22, top: 7, width: 7, height: 7, borderRadius: '50%', background: c.amber }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'baseline' }}>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '15px', fontWeight: 700, color: c.ink, lineHeight: 1.35, margin: 0, flex: '1 1 220px' }}>
                    {role.title}
                  </h3>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: c.quiet, margin: 0, letterSpacing: '0.04em' }}>
                    <time>{role.dates}</time>
                  </p>
                </div>
                {role.place ? (
                  <p style={{ fontFamily: "'Lora', serif", fontStyle: 'italic', fontSize: '14px', color: c.muted, margin: '4px 0 8px' }}>
                    {role.place}
                  </p>
                ) : null}
                <ul style={{ margin: role.place ? 0 : '8px 0 0', paddingLeft: '1.15em', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {role.points.map((point) => (
                    <li key={point.slice(0, 40)} style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.6 }}>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-block" style={{ marginBottom: 36 }}>
          <SectionTitle color={c.amber}>Selected prototypes</SectionTitle>
          <p style={{ fontFamily: "'Lora', serif", fontSize: '14px', fontStyle: 'italic', color: c.muted, margin: '0 0 10px' }}>
            {cv.prototypesNote}
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.15em', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {cv.prototypes.map((proto) => (
              <li key={proto.name} style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.6 }}>
                <strong style={{ color: c.ink }}>{proto.name}:</strong> {proto.detail}{' '}
                {proto.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 ? ' · ' : null}
                    <a href={link.href} style={{ color: c.amber }}>{link.label}</a>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </section>

        <section className="cv-block" style={{ marginBottom: 36 }}>
          <SectionTitle color={c.amber}>Education and development</SectionTitle>
          <ul style={{ margin: 0, paddingLeft: '1.15em', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {cv.educationAndDevelopment.map((line) => (
              <li key={line.slice(0, 40)} style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.6 }}>
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className="cv-block">
          <SectionTitle color={c.amber}>Languages</SectionTitle>
          <p style={{ fontFamily: "'Lora', serif", fontSize: '15px', lineHeight: 1.6, margin: 0 }}>
            {cv.languages}
          </p>
        </section>

        <footer className="no-print" style={{ marginTop: 40, paddingTop: 20, borderTop: `1px solid ${c.divider}`, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to="/" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: c.amber, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
            Home
          </Link>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '8px', letterSpacing: '0.08em', color: c.quiet, margin: 0, lineHeight: 1.6 }}>
            {NONCOMMERCIAL_LINE}
          </p>
        </footer>
      </article>
    </div>
  )
}
