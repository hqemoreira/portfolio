import { Link } from 'react-router-dom'
import { CaseShell } from '../../components/CaseShell'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { NONCOMMERCIAL_LINE } from '../../copy'
import { t } from '../../theme'
import { resourceHref } from './cpUtils'

export function CpShell({ theme = 'dark', children }) {
  const isLight = theme === 'light'
  const c = t(isLight)
  const { phone, tablet } = useBreakpoint()

  return (
    <CaseShell theme={theme}>
      <div
        style={{
          maxWidth: '920px',
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box',
          paddingTop: phone ? 'max(88px, calc(64px + env(safe-area-inset-top)))' : 110,
          paddingBottom: phone ? 'max(40px, env(safe-area-inset-bottom))' : 56,
          paddingLeft: phone ? 'max(16px, env(safe-area-inset-left))' : tablet ? 28 : 40,
          paddingRight: phone ? 'max(16px, env(safe-area-inset-right))' : tablet ? 28 : 40,
        }}
      >
        <nav
          aria-label="Commercial Path educational"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: phone ? 8 : 16,
            alignItems: 'center',
            marginBottom: 28,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '9px',
            letterSpacing: '0.16em',
          }}
        >
          <Link to="/commercial-path" style={{ color: c.amber, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
            Educational edition
          </Link>
          <span style={{ color: c.quiet }}>·</span>
          <Link to="/work/commercial-path" style={{ color: c.quiet, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
            Professional case
          </Link>
          <span style={{ color: c.quiet }}>·</span>
          <Link to="/" style={{ color: c.quiet, textDecoration: 'none', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
            Home
          </Link>
        </nav>
        {children}
        <p
          style={{
            marginTop: 48,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '8px',
            letterSpacing: '0.1em',
            color: c.quiet,
            lineHeight: 1.7,
          }}
        >
          {NONCOMMERCIAL_LINE}
        </p>
      </div>
    </CaseShell>
  )
}

export function CpEyebrow({ children, c }) {
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '9px',
        letterSpacing: '0.28em',
        color: c.amber,
        textTransform: 'uppercase',
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  )
}

export function CpTitle({ children, phone, c }) {
  return (
    <h1
      style={{
        fontFamily: "'Fraunces', serif",
        fontSize: phone ? '36px' : 'clamp(36px, 5vw, 56px)',
        fontWeight: 200,
        fontStyle: 'italic',
        color: c.ink,
        letterSpacing: '-0.03em',
        lineHeight: 1.08,
        margin: '0 0 16px',
      }}
    >
      {children}
    </h1>
  )
}

export function CpLead({ children, c }) {
  return (
    <p
      style={{
        fontFamily: "'Lora', serif",
        fontSize: '16px',
        color: c.body,
        lineHeight: 1.7,
        maxWidth: '62ch',
        margin: '0 0 28px',
      }}
    >
      {children}
    </p>
  )
}

export function CpSectionLabel({ children, c }) {
  return (
    <h2
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '9px',
        letterSpacing: '0.24em',
        textTransform: 'uppercase',
        color: c.amber,
        margin: '36px 0 14px',
      }}
    >
      {children}
    </h2>
  )
}

export function CpBody({ children, c }) {
  return (
    <p style={{ fontFamily: "'Lora', serif", fontSize: '15px', color: c.body, lineHeight: 1.8, margin: '0 0 12px', maxWidth: '65ch' }}>
      {children}
    </p>
  )
}

export function ResourceLink({ item, c, primary = false, note }) {
  return (
    <Link
      to={resourceHref(item)}
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        padding: '14px 0',
        borderBottom: `1px solid ${c.divider}`,
        minHeight: 44,
      }}
    >
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '8px',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: primary ? c.amber : c.quiet,
          marginBottom: 6,
        }}
      >
        {item.kind === 'article' ? 'Article' : 'Worksheet'}
        {note ? ` · ${note}` : ''}
      </div>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '16px', color: c.ink, lineHeight: 1.35 }}>{item.title}</div>
      {item.description ? (
        <div style={{ fontFamily: "'Lora', serif", fontSize: '14px', color: c.body, lineHeight: 1.6, marginTop: 6, maxWidth: '60ch' }}>
          {item.description}
        </div>
      ) : null}
    </Link>
  )
}
