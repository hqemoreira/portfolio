/**
 * Generate public/Henrique_Moreira_CV.pdf from content/cv.js (single source of truth).
 * Usage: npm run build:cv
 *
 * Requires Google Chrome (or Chromium) on Windows for headless print.
 * Does not overwrite files under cv/backups/.
 */

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { cv } from '../content/cv.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const outDir = join(root, 'cv')
const publicPdf = join(root, 'public', cv.meta.pdfFilename)
const workHtml = join(outDir, 'Henrique_Moreira_CV.html')
const workPdf = join(outDir, cv.meta.pdfFilename)

function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean)
  for (const p of candidates) {
    if (existsSync(p)) return p
  }
  return null
}

function buildHtml() {
  const profile = cv.profile.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')
  const whatIBring = cv.whatIBring
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.label)}:</strong> ${escapeHtml(item.detail)}</li>`,
    )
    .join('\n')

  const roles = cv.roles
    .map((role) => {
      const bullets = role.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('\n')
      const placeLine = role.place
        ? `\n      <div class="job-sub">${escapeHtml(role.place)}</div>`
        : ''
      return `
    <div class="job">
      <div class="job-head">
        <div class="job-title">${escapeHtml(role.title)}</div>
        <div class="job-dates">${escapeHtml(role.dates)}</div>
      </div>${placeLine}
      <ul class="bullets">
        ${bullets}
      </ul>
    </div>`
    })
    .join('\n')

  const prototypes = cv.prototypes
    .map((proto) => {
      const links = proto.links
        .map((l) => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`)
        .join(' · ')
      return `<li><strong>${escapeHtml(proto.name)}:</strong> ${escapeHtml(proto.detail)} ${links}</li>`
    })
    .join('\n')

  const education = cv.educationAndDevelopment
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(cv.meta.pdfTitle)}</title>
  <meta name="author" content="${escapeHtml(cv.meta.pdfAuthor)}" />
  <style>
    @page { size: A4; margin: 14mm 14mm 14mm 14mm; }
    * { box-sizing: border-box; }
    html, body { margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", Calibri, Arial, sans-serif;
      font-size: 9.5pt;
      line-height: 1.35;
      color: #1a1a1a;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    h1 {
      margin: 0;
      font-size: 18pt;
      font-weight: 700;
      letter-spacing: 0.02em;
      line-height: 1.15;
    }
    .role {
      margin: 6px 0 6px;
      font-size: 10pt;
      font-weight: 600;
      color: #222;
      line-height: 1.35;
    }
    .contact {
      margin: 0 0 12px;
      font-size: 9pt;
      color: #333;
      line-height: 1.45;
    }
    .contact a { color: #1a1a1a; text-decoration: underline; text-underline-offset: 1px; }
    .sep { color: #666; }
    h2 {
      margin: 14px 0 6px;
      padding: 0 0 3px;
      border-bottom: 1px solid #222;
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      line-height: 1.25;
      page-break-after: avoid;
      break-after: avoid-page;
    }
    p { margin: 0 0 6px; }
    ul.bullets, ul.skills {
      margin: 0 0 4px;
      padding: 0 0 0 1.15em;
      list-style-type: disc;
    }
    ul.bullets li, ul.skills li {
      margin: 0 0 4px;
      padding: 0;
      line-height: 1.35;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .section {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .muted {
      color: #555;
      font-size: 9pt;
      font-style: italic;
      margin: 0 0 6px;
    }
    .employer {
      margin: 0 0 2px;
      font-weight: 700;
      font-size: 10pt;
    }
    .employer-place {
      margin: 0 0 8px;
      font-style: italic;
      font-size: 9pt;
      color: #333;
    }
    .job { margin: 0 0 10px; }
    .job-head {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: baseline;
      margin: 0;
    }
    .job-title {
      font-weight: 700;
      font-size: 10pt;
      line-height: 1.3;
      flex: 1 1 auto;
    }
    .job-dates {
      font-weight: 700;
      font-size: 9pt;
      white-space: nowrap;
      flex: 0 0 auto;
    }
    .job-sub {
      margin: 2px 0 4px;
      font-style: italic;
      font-size: 9pt;
      color: #333;
      line-height: 1.3;
    }
  </style>
</head>
<body>
  <h1>${escapeHtml(cv.name.toUpperCase())}</h1>
  <p class="role">${escapeHtml(cv.tagline)}</p>
  <p class="contact">
    ${escapeHtml(cv.location)} <span class="sep">·</span>
    <a href="${escapeHtml(cv.phoneHref)}">${escapeHtml(cv.phone)}</a> <span class="sep">·</span>
    <a href="${escapeHtml(cv.emailHref)}">${escapeHtml(cv.email)}</a> <span class="sep">·</span>
    <a href="${escapeHtml(cv.linkedinHref)}">${escapeHtml(cv.linkedinLabel)}</a> <span class="sep">·</span>
    <a href="${escapeHtml(cv.websiteHref)}">${escapeHtml(cv.websiteLabel)}</a>
  </p>

  <h2>Profile</h2>
  ${profile}

  <h2>What I bring</h2>
  <ul class="skills">
    ${whatIBring}
  </ul>

  <h2>Professional experience</h2>
  <p class="employer">${escapeHtml(cv.employer.name)}</p>
  <p class="employer-place">${escapeHtml(cv.employer.place)}</p>
  ${roles}

  <div class="section">
    <h2>Selected prototypes</h2>
    <p class="muted">${escapeHtml(cv.prototypesNote)}</p>
    <ul class="bullets">
      ${prototypes}
    </ul>
  </div>

  <div class="section">
    <h2>Education and development</h2>
    <ul class="bullets">
      ${education}
    </ul>
  </div>

  <div class="section">
    <h2>Languages</h2>
    <p>${escapeHtml(cv.languages)}</p>
  </div>
</body>
</html>
`
}

function printPdf(chromePath) {
  const fileUrl = pathToFileURL(workHtml).href
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--print-to-pdf=${workPdf}`,
    fileUrl,
  ]
  const result = spawnSync(chromePath, args, { encoding: 'utf8' })
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout || 'Chrome print failed')
    process.exit(result.status ?? 1)
  }
  if (!existsSync(workPdf)) {
    console.error('PDF was not created:', workPdf)
    process.exit(1)
  }
}

function patchPdfMetadata(pdfPath) {
  // Chrome headless sets Title from <title> and often omits Author.
  // Patch Info dictionary strings in-place when lengths allow, else rewrite via /Info update.
  let buf = readFileSync(pdfPath)
  let text = buf.toString('latin1')

  const title = cv.meta.pdfTitle
  const author = cv.meta.pdfAuthor

  // Prefer replacing existing Title if present and long enough; otherwise leave Chrome title.
  // Inject Author into trailer Info if missing by appending an updated info object is complex.
  // Simpler approach: use a small PDF metadata rewrite with literal replacements for Title,
  // and insert /Author if the Info dict is found without it.

  const titleEscaped = title.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)')
  const authorEscaped = author.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)')

  // Replace /Title (...) if present
  if (/\/Title\s*\(/.test(text)) {
    text = text.replace(/\/Title\s*\((?:\\.|[^\\)])*\)/, `/Title (${titleEscaped})`)
  }

  // Insert or replace /Author
  if (/\/Author\s*\(/.test(text)) {
    text = text.replace(/\/Author\s*\((?:\\.|[^\\)])*\)/, `/Author (${authorEscaped})`)
  } else if (/\/Title\s*\((?:\\.|[^\\)])*\)/.test(text)) {
    text = text.replace(
      /(\/Title\s*\((?:\\.|[^\\)])*\))/,
      `$1\n/Author (${authorEscaped})`,
    )
  } else {
    // Last resort: leave as-is and warn — verification step will catch missing Author
    console.warn('Warning: could not locate PDF Info dictionary to set Author.')
  }

  writeFileSync(pdfPath, Buffer.from(text, 'latin1'))
}

mkdirSync(outDir, { recursive: true })
writeFileSync(workHtml, buildHtml(), 'utf8')

const chrome = findChrome()
if (!chrome) {
  console.error('Chrome/Edge not found. Set CHROME_PATH or install Google Chrome.')
  process.exit(1)
}

console.log('Printing with:', chrome)
printPdf(chrome)
patchPdfMetadata(workPdf)
copyFileSync(workPdf, publicPdf)
console.log('Wrote', publicPdf)
console.log('Working copy', workPdf)
